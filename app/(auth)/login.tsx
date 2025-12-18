// app/(auth)/login.tsx
import { useRouter } from "expo-router"
import { useEffect, useState } from "react"
import { Button, Text, TextInput, View } from "react-native"
import { useAuth } from "../../src/auth/useAuth"

export default function LoginScreen() {
  const router = useRouter()
  const { signIn, session, role, loading } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Cuando haya sesión + rol, redirigimos
  useEffect(() => {
    if (!session || !role) return

    if (role === "student") {
      router.replace("//(app)/(student)")
    } else if (role === "teacher") {
      router.replace("//(app)/(teacher)")
    } else if (role === "admin") {
      router.replace("//(app)/(admin)")
    }
  }, [session, role])

  const handleLogin = async () => {
    try {
      setSubmitting(true)
      setError(null)
      await signIn(email.trim(), password)
      // onAuthStateChange actualizará session+role
    } catch (e: any) {
      setError(e?.message ?? "Error al iniciar sesión")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 16 }}>
      <Text style={{ fontSize: 24, marginBottom: 16 }}>Campus Planner</Text>

      {error && <Text style={{ color: "red", marginBottom: 8 }}>{error}</Text>}
      {loading && (
        <Text style={{ marginBottom: 8 }}>Comprobando sesión...</Text>
      )}

      <Text>Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={{
          borderWidth: 1,
          borderRadius: 8,
          padding: 8,
          marginBottom: 12,
        }}
      />

      <Text>Contraseña</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          borderWidth: 1,
          borderRadius: 8,
          padding: 8,
          marginBottom: 16,
        }}
      />

      <Button
        title={submitting ? "Entrando..." : "Entrar"}
        onPress={handleLogin}
        disabled={submitting}
      />
    </View>
  )
}
