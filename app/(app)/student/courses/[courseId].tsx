import { useLocalSearchParams } from "expo-router"
import { Text, View } from "react-native"

export default function StudentCourseDetailScreen() {
    const { courseId } = useLocalSearchParams<{ courseId: string }>()

    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Text style={{ fontSize: 22, marginBottom: 8 }}>
                Curso {courseId}
            </Text>
            <Text>Aquí irá el planner: tareas, parciales, "qué necesito para pasar"... </Text>
        </View>
    )
}
