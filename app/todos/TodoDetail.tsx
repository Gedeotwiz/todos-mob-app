import { DeleteCard, DoneCard, EditCard } from "@/components/__ui__/ActionCard"
import { useDeleteTodoMutation, useUpdateTodoMutation } from "@/components/Redux/auth/api.slice"
import { TodoStatus } from "@/components/Redux/types/enum"
import GLinearGradient from "@/components/ui/GGradient"
import { useLocalSearchParams, useRouter } from "expo-router"
import { Alert, Image, Text, TouchableOpacity, View } from "react-native"
import back from "../../assets/icon/back.png"

export default function TodoDetails() {
  const router = useRouter()
  const { id, title, summary, description, time, status, members, subtasks, done, priority } = useLocalSearchParams()

  const isDone = status === 'DONE'


  const [markDone] = useUpdateTodoMutation()
  const [deleteTodo] = useDeleteTodoMutation()

  const data = {
    title: String(title),
    summary: String(summary),
    description: String(description),
    time:String(time),
    status: TodoStatus.DONE,
    members: String(members ?? "").split(",").filter(Boolean),
    subtasks: Number(subtasks ?? 0),
    done: Number(done ?? 0),
    priority: (["Low", "Medium", "High"] as const).find((value) => value === priority) ?? "Low",
  }

  const handleDone = async () => {
    try {
      await markDone({ id: String(id), DTO: data }).unwrap()
      Alert.alert("Success", "Todo marked as done ")
      router.back()
    } catch {
      Alert.alert("Error", "Failed to update todo")
    }
  }

  const HandleDelete = async () =>{
    try {
       await deleteTodo({id:String(id)}).unwrap()
       Alert.alert('Success', 'Todo deleted successfully')
       router.push("/(tabs)/Todos")
    } catch {
      Alert.alert("Error", 'Fail to delete todo')
    }
  }

  return (
    <GLinearGradient>
      <View className="h-full py-10 px-10 flex flex-col gap-10">
        <TouchableOpacity
          className="py-5 flex flex-row justify-start items-center gap-2"
          onPress={() => router.back()}
        >
          <Image source={back} className="w-10 h-10" />
          <Text className="text-lg font-poppins-bold text-white">Todo Details</Text>
        </TouchableOpacity>

        <View className="pb-10 border-b border-gray-300 flex flex-col gap-2">
          <Text className="text-lg font-poppins-bold text-white">{title}</Text>
          <Text className="font-poppins text-white">{time}</Text>
        </View>

        <View className="flex flex-col gap-5">
          <Text className="font-poppins-medium text-white">{summary}</Text>
          <Text className="font-poppins text-white">{description}</Text>
        </View>

        <View className="flex flex-row gap-5 justify-center items-center pt-5">
          
          {!isDone && (
            <DoneCard name="done" title="Done" onPress={handleDone} />
          )}
          <DeleteCard name="delete" title="Delete" onPress={HandleDelete}/>
          <EditCard name="edit" title="Update" onPress={() => router.push({ pathname: "/todos/EditTodo", params: { id: String(id), title: String(title), summary: String(summary), description: String(description), time: String(time), status: String(status), members: String(members ?? ""), subtasks: String(subtasks ?? "0"), done: String(done ?? "0"), priority: String(priority ?? "Low") } })}/>
        </View>
      </View>
    </GLinearGradient>
  )
}
