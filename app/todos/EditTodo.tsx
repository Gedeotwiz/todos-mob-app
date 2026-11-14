import AddTodoForm from "@/components/forms/AddTodoForm";
import { TodoStatus } from "@/components/Redux/types/enum";
import { TaskPriority } from "@/components/Redux/types/integration.type";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EditTodo() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string; title: string; summary: string; description: string; time: string; status: string; members: string; subtasks: string; done: string; priority: string }>();

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <Pressable style={styles.backButton} onPress={() => router.back()}><MaterialCommunityIcons name="arrow-left" size={21} color="#393452" /></Pressable>
          <Text style={styles.eyebrow}>KEEP IT UP TO DATE</Text>
          <Text style={styles.title}>Edit task</Text>
          <Text style={styles.subtitle}>Update the details or change when you plan to finish.</Text>
          <View style={styles.formCard}>
            <AddTodoForm
              initialValues={{
                title: String(params.title ?? ""),
                summary: String(params.summary ?? ""),
                description: String(params.description ?? ""),
                members: String(params.members ?? ""),
                subtasks: String(params.subtasks ?? "0"),
                done: String(params.done ?? "0"),
                status: Object.values(TodoStatus).find((value) => value === params.status) ?? TodoStatus.OFF_TRACK,
                priority: (["Low", "Medium", "High"] as TaskPriority[]).find((value) => value === params.priority) ?? "Low",
              }}
              buttonLabel="Continue to due date"
              onPress={(data) => router.push({
                pathname: "/todos/TodoTime",
                params: { ...data, id: String(params.id), time: String(params.time ?? ""), mode: "edit" },
              })}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f7f8fc" }, flex: { flex: 1 }, content: { flexGrow: 1, paddingHorizontal: 22, paddingTop: 8, paddingBottom: 28 },
  backButton: { width: 42, height: 42, alignItems: "center", justifyContent: "center", backgroundColor: "white", borderRadius: 14, borderWidth: 1, borderColor: "#ececf2", marginBottom: 30 },
  eyebrow: { color: "#8a7ac7", fontSize: 10, fontWeight: "700", letterSpacing: 1.3, marginBottom: 7 }, title: { color: "#25213d", fontSize: 28, fontWeight: "700", letterSpacing: -0.8 },
  subtitle: { color: "#858ba2", fontSize: 13, lineHeight: 20, marginTop: 7, marginBottom: 20 },
  formCard: { backgroundColor: "white", borderRadius: 20, padding: 18, borderWidth: 1, borderColor: "#e9eaf1", shadowColor: "#292347", shadowOpacity: 0.04, shadowRadius: 14, shadowOffset: { width: 0, height: 5 }, elevation: 2 },
});
