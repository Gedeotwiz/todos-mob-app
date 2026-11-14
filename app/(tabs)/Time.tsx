import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useGetTodosQuery } from "@/components/Redux/auth/api.slice";
import { TodoStatus } from "@/components/Redux/types/enum";
import { TodoResponse } from "@/components/Redux/types/integration.type";

function parseDueDate(value: string): Date | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  const date = match
    ? new Date(Number(match[3]), Number(match[1]) - 1, Number(match[2]))
    : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export default function DueDatesScreen() {
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useGetTodosQuery();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todos = (data?.payload.data ?? [])
    .map((todo) => ({ todo, dueDate: parseDueDate(todo.time) }))
    .filter(
      (item): item is { todo: TodoResponse; dueDate: Date } =>
        item.dueDate !== null && item.todo.status !== TodoStatus.DONE,
    )
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());

  const openTodo = (todo: TodoResponse) => router.push({
    pathname: "/todos/TodoDetail",
    params: {
      id: todo.id,
      title: todo.title,
      summary: todo.summary,
      description: todo.description,
      time: todo.time,
      status: todo.status,
      members: todo.members.join(","),
      subtasks: String(todo.subtasks),
      done: String(todo.done),
      priority: todo.priority,
    },
  });

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>PLAN AHEAD</Text>
        <Text style={styles.title}>Due dates</Text>
        <Text style={styles.subtitle}>Your open tasks, ordered by deadline.</Text>
      </View>
      {isLoading ? (
        <ActivityIndicator color="#7152e8" style={styles.loader} />
      ) : isError ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Couldn’t load due dates</Text>
          <Pressable onPress={() => refetch()}><Text style={styles.retry}>Try again</Text></Pressable>
        </View>
      ) : todos.length === 0 ? (
        <View style={styles.empty}>
          <MaterialCommunityIcons name="calendar-check-outline" size={34} color="#7152e8" />
          <Text style={styles.emptyTitle}>No upcoming due dates</Text>
          <Text style={styles.emptyText}>Open tasks with a deadline will appear here.</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
          {todos.map(({ todo, dueDate }) => {
            const daysRemaining = Math.round((dueDate.getTime() - today.getTime()) / 86400000);
            const label = daysRemaining < 0
              ? Math.abs(daysRemaining) + " day" + (daysRemaining === -1 ? "" : "s") + " overdue"
              : daysRemaining === 0 ? "Due today" : daysRemaining === 1 ? "Due tomorrow" : "Due in " + daysRemaining + " days";
            return (
              <Pressable key={todo.id} style={styles.card} onPress={() => openTodo(todo)}>
                <View style={styles.dateIcon}><MaterialCommunityIcons name="calendar-clock-outline" size={21} color="#7152e8" /></View>
                <View style={styles.cardBody}>
                  <Text style={styles.taskTitle} numberOfLines={1}>{todo.title}</Text>
                  <Text style={styles.dateText}>{todo.time}{" · "}{label}</Text>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={21} color="#a5a8b8" />
              </Pressable>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f7f8fc" },
  header: { backgroundColor: "#2c2748", paddingHorizontal: 20, paddingTop: 24, paddingBottom: 25 },
  eyebrow: { color: "#aaa1d5", fontSize: 10, fontWeight: "700", letterSpacing: 1.3 },
  title: { color: "white", fontSize: 27, fontWeight: "700", marginTop: 7 },
  subtitle: { color: "#c6c2d8", fontSize: 12, marginTop: 3 },
  list: { padding: 18, gap: 10 },
  card: { backgroundColor: "white", borderWidth: 1, borderColor: "#e8e9f0", borderRadius: 14, padding: 14, flexDirection: "row", alignItems: "center", gap: 12 },
  dateIcon: { height: 40, width: 40, borderRadius: 12, backgroundColor: "#f1efff", alignItems: "center", justifyContent: "center" },
  cardBody: { flex: 1 },
  taskTitle: { color: "#25213d", fontSize: 14, fontWeight: "600" },
  dateText: { color: "#858ba2", fontSize: 11, marginTop: 4 },
  loader: { marginTop: 36 },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", padding: 28 },
  emptyTitle: { color: "#25213d", fontSize: 15, fontWeight: "600", marginTop: 10 },
  emptyText: { color: "#858ba2", fontSize: 12, marginTop: 5, textAlign: "center" },
  retry: { color: "#7152e8", marginTop: 8, fontWeight: "600" },
});
