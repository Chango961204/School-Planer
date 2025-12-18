import type { Session } from "@supabase/supabase-js"
import { createContext } from "react"

export type AppRole = "student" | "teacher" | "admin"

export interface AuthContextValue {
  loading: boolean 
  session: Session | null
  role: AppRole | null
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, role?: AppRole) => Promise<void>
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
