// app/(app)/(admin)/index.tsx
import { useRouter } from "expo-router"
import { Button, ScrollView, Text, View } from "react-native"
import { useAuth } from "../../../src/auth/useAuth"

export default function AdminHomeScreen() {
  const router = useRouter()
  const { signOut } = useAuth()

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        padding: 16,
        paddingTop: 48,
      }}
    >
      <Text style={{ fontSize: 24, marginBottom: 16 }}>
        Panel de administrador
      </Text>

      <Text style={{ marginBottom: 24 }}>
        Aquí podrás gestionar todo: cursos, usuarios, roles, planner, etc.
      </Text>

      <Text style={{ fontSize: 18, marginBottom: 8 }}>
        Navegación rápida
      </Text>

      <View style={{ marginBottom: 12 }}>
        <Button
          title="Ver app como ALUMNO"
          onPress={() => router.push("//(app)/(student)")}
        />
      </View>

      <View style={{ marginBottom: 12 }}>
        <Button
          title="Ver app como MAESTRO"
          onPress={() => router.push("//(app)/(teacher)")}
        />
      </View>

      <View style={{ marginTop: 32, marginBottom: 8 }}>
        <Text style={{ fontSize: 18, marginBottom: 8 }}>
          Herramientas de administración (luego las llenamos)
        </Text>
      </View>

      <View style={{ marginBottom: 8 }}>
        <Button
          title="Gestión de usuarios (pendiente)"
          onPress={() => {
            // Aquí luego pondremos una ruta como /(app)/(admin)/users
          }}
        />
      </View>

      <View style={{ marginBottom: 8 }}>
        <Button
          title="Gestión de cursos (pendiente)"
          onPress={() => {
            // Aquí luego pondremos /(app)/(admin)/courses
          }}
        />
      </View>

      <View style={{ marginTop: 32 }}>
        <Button
          title="Cerrar sesión"
          color="red"
          onPress={async () => {
            await signOut()
            router.replace("/(auth)/login")
          }}
        />
      </View>
    </ScrollView>
  )
}
