// src/features/courses/hooks.ts
import { useEffect, useState } from "react"
import {
    fetchCoursesFromSupabase,
    getLocalCourses,
    saveCoursesToLocal,
} from "./api"
import type { UserCourse } from "./types"

export function useCourses() {
    const [courses, setCourses] = useState<UserCourse[]>([])
    const [loading, setLoading] = useState(true)
    const [syncing, setSyncing] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        // 1) Primero leer de SQLite
        const local = getLocalCourses()
        setCourses(local)
        setLoading(false)

        // 2) Intentar sync con Supabase
        syncFromSupabase()
    }, [])

    const syncFromSupabase = async () => {
        try {
            setSyncing(true)
            setError(null)
            const remote = await fetchCoursesFromSupabase()
            saveCoursesToLocal(remote)
            setCourses(remote)
        } catch (e: any) {
            setError(e?.message ?? "Error al sincronizar cursos")
        } finally {
            setSyncing(false)
        }
    }

    return {
        courses,
        loading,
        syncing,
        error,
        refetch: syncFromSupabase,
    }
}
