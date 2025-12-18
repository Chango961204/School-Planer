// app/(app)/_layout.tsx
import { Slot } from "expo-router"

export default function AppGroupLayout() {
  // luego aquí validamos la sesión, por ahora solo mostramos las rutas hijas
  return <Slot />
}
