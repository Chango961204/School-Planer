// src/features/courses/api.ts
import { supabase } from "../../config/supabase"
import { db } from "../../db/sqlite"
import type { UserCourse } from "./types"

// 1) Traer cursos del usuario desde Supabase
export async function fetchCoursesFromSupabase(): Promise<UserCourse[]> {
    const { data, error } = await supabase
        .from("course_members")
        .select(`
      role,
      courses:course_id (
        id,
        title,
        updated_at
      )
    `)

    if (error) {
        console.error("Error fetchCoursesFromSupabase", error)
        throw error
    }

    const courses: UserCourse[] =
        data?.map((row: any) => ({
            id: row.courses.id,
            title: row.courses.title,
            role: row.role,
            updated_at: row.courses.updated_at ?? new Date().toISOString(),
        })) ?? []

    return courses
}

// 2) Guardar cursos en SQLite
export function saveCoursesToLocal(courses: UserCourse[]) {
    const statement = db.prepareSync(`
    INSERT INTO local_courses (id, title, role, updated_at)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      title = excluded.title,
      role = excluded.role,
      updated_at = excluded.updated_at
  `)

    db.execSync("BEGIN")
    try {
        for (const c of courses) {
            statement.executeSync([c.id, c.title, c.role, c.updated_at])
        }
        db.execSync("COMMIT")
    } catch (e) {
        db.execSync("ROLLBACK")
        console.error("Error saveCoursesToLocal", e)
    } finally {
        statement.finalizeSync()
    }
}

// 3) Leer cursos desde SQLite
export function getLocalCourses(): UserCourse[] {
    const result = db.getAllSync<{
        id: string
        title: string
        role: UserCourse["role"]
        updated_at: string
    }>(`SELECT * FROM local_courses ORDER BY title ASC`)

    return result.map((row) => ({
        id: row.id,
        title: row.title,
        role: row.role,
        updated_at: row.updated_at,
    }))
}
