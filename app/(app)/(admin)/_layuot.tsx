// app/(app)/(admin)/_layout.tsx
import { Stack, useRouter } from "expo-router"
import { useEffect } from "react"
import { useRole } from "../../../src/auth/useRole"

export default function AdminLayout() {
  const { role, loading } = useRole()
  const router = useRouter()

  useEffect(() => {
    if (loading) return
    // Si no eres admin, te sacamos de aquí
    if (role !== "admin") {
      // si es maestro, lo mandamos a maestro
      if (role === "teacher") {
        router.replace("//(app)/(teacher)")
      } else if (role === "student") {
        router.replace("//(app)/(student)")
      } else {
        router.replace("/(auth)/login")
      }
    }
  }, [role, loading])

  if (loading) return null

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "Panel administrador" }}
      />
    </Stack>
  )
}
