import type { Session } from "@supabase/supabase-js"
import { PropsWithChildren, useEffect, useState } from "react"
import { supabase } from "../config/supabase"
import { AppRole, AuthContext, AuthContextValue } from "./AuthContext"

export function AuthProvider({ children }: PropsWithChildren) {
  const [loading, setLoading] = useState(true)
  const [session, setSession] = useState<Session | null>(null)
  const [role, setRole] = useState<AppRole | null>(null)

  useEffect(() => {
    const init = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession()

        setSession(session ?? null)

        if (session?.user) {
          await loadProfileRole(session.user.id)
        }
      } catch (e) {
        console.warn("Error inicializando auth", e)
      } finally {
        setLoading(false)
      }
    }

    init()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session ?? null)
      if (session?.user) {
        loadProfileRole(session.user.id)
      } else {
        setRole(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const loadProfileRole = async (userId: string) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .maybeSingle()

    if (error) {
      console.warn("Error cargando perfil", error)
      return
    }

    if (data?.role) {
      setRole(data.role as AppRole)
    }
  }

  const signIn: AuthContextValue["signIn"] = async (email, password) => {
    setLoading(true)
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (error) throw error
      // onAuthStateChange se encargará de actualizar sesión y rol
    } finally {
      setLoading(false)
    }
  }

  const signUp: AuthContextValue["signUp"] = async (
    email,
    password,
    roleInput = "student"
  ) => {
    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      })
      if (error) throw error

      const user = data.user
      if (user) {
        const { error: upsertError } = await supabase.from("profiles").upsert({
          id: user.id,
          role: roleInput,
        })
        if (upsertError) console.warn("Error creando perfil", upsertError)
      }
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    setLoading(true)
    try {
      await supabase.auth.signOut()
    } finally {
      setLoading(false)
    }
  }

  const value: AuthContextValue = {
    loading,
    session,
    role,
    signIn,
    signUp,
    signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
