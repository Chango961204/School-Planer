// app/(app)/(teacher)/_layout.tsx
import { Stack, useRouter } from "expo-router"
import { useEffect } from "react"
import { useRole } from "../../../src/auth/useRole"

export default function TeacherLayout() {
  const { role, loading } = useRole()
  const router = useRouter()

  useEffect(() => {
    if (loading) return
    if (!role) {
      router.replace("/(auth)/login")
      return
    }

    // Si es alumno NO debería estar aquí
    if (role === "student") {
      router.replace("//(app)/(student)")
    }
    // Si es admin, se permite (admin puede ver vista maestro)
  }, [role, loading])

  if (loading) return null

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Maestro" }} />
      {/* más pantallas de maestro */}
    </Stack>
  )
}
