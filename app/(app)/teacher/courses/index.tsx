// app/(app)/(teacher)/courses/index.tsx
import { useRouter } from "expo-router"
import { FlatList, Text, TouchableOpacity, View } from "react-native"

const mockTeacherCourses = [
    { id: "1", title: "Cálculo I (Docente)" },
]

export default function TeacherCoursesScreen() {
    const router = useRouter()

    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Text style={{ fontSize: 22, marginBottom: 8 }}>Cursos como docente</Text>

            <FlatList
                data={mockTeacherCourses}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={{
                            padding: 12,
                            borderWidth: 1,
                            borderRadius: 8,
                            marginBottom: 8,
                        }}
                        onPress={() =>
                            router.push(
                                `//(app)/(teacher)/courses/${item.id}` as const
                            )
                        }
                    >
                        <Text style={{ fontSize: 16 }}>{item.title}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    )
}
