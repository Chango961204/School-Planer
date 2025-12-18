// app/index.tsx
import { useRouter } from "expo-router"
import { useEffect } from "react"
import { ActivityIndicator, View } from "react-native"
import { useAuth } from "../src/auth/useAuth"

export default function Index() {
  const router = useRouter()
  const { loading, session, role } = useAuth()

  useEffect(() => {
    if (loading) return

    if (!session) {
      router.replace("/(auth)/login")
      return
    }

    if (role === "admin") router.replace("//(app)/(admin)")
    else if (role === "teacher") router.replace("//(app)/(teacher)")
    else router.replace("//(app)/(student)")
  }, [loading, session, role])

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator />
    </View>
  )
}
