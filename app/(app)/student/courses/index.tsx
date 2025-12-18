import { useRouter } from "expo-router"
import { FlatList, Text, TouchableOpacity, View } from "react-native"

// por ahora dummy data; luego conectamos useCourses()
const mockCourses = [
    { id: "1", title: "Cálculo I" },
    { id: "2", title: "Redes de Computadoras" },
]

export default function StudentCoursesScreen() {
    const router = useRouter()

    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Text style={{ fontSize: 22, marginBottom: 8 }}>Mis cursos</Text>

            <FlatList
                data={mockCourses}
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
                                `//(app)/(student)/courses/${item.id}` as const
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
