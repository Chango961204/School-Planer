// app/(app)/(student)/_layout.tsx
import { Stack, useRouter } from "expo-router"
import { useEffect } from "react"
import { useRole } from "../../../src/auth/useRole"

export default function StudentLayout() {
  const { role, loading } = useRole()
  const router = useRouter()

  useEffect(() => {
    if (loading) return
    if (!role) {
      router.replace("/(auth)/login")
      return
    }

    // Si es teacher, podrías rechazarlo, pero como admin supervisa todo, lo dejamos entrar
    if (role === "teacher") {
      router.replace("//(app)/(teacher)")
    }
  }, [role, loading])

  if (loading) return null

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Alumno" }} />
      {/* más pantallas de alumno */}
    </Stack>
  )
}
