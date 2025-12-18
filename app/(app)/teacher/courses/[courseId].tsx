import { useLocalSearchParams } from "expo-router"
import { Text, View } from "react-native"

export default function TeacherCourseDetailScreen() {
    const { courseId } = useLocalSearchParams<{ courseId: string }>()

    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Text style={{ fontSize: 22, marginBottom: 8 }}>
                Gestionar curso {courseId}
            </Text>
            <Text>Aquí el maestro podrá crear tareas, evaluaciones, etc.</Text>
        </View>
    )
}
