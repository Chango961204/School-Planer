export type UserCourseRole = "student" | "teacher" | "assistant"

export interface UserCourse {
    id: string
    title: string
    role: UserCourseRole
    updated_at: string
}
