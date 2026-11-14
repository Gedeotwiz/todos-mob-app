import FormButton from '@/components/forms/FormButton';
import { useAddTodosMutation, useUpdateTodoMutation } from '@/components/Redux/auth/api.slice';
import { TodoStatus } from '@/components/Redux/types/enum';
import type { TaskPriority } from '@/components/Redux/types/integration.type';
import GLinearGradient from '@/components/ui/GGradient';
import { Calendar } from '@ui-kitten/components';
import { useGlobalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Image, Text, TouchableOpacity, View } from "react-native";
import back from "../../assets/icon/back.png";

export default function TodosTime(){
    const router = useRouter();
    const params = useGlobalSearchParams<{
        title?: string; summary?: string; description?: string; members?: string;
        subtasks?: string; done?: string; status?: string; priority?: string;
        id?: string; mode?: string; time?: string;
    }>();
    const { title, summary, description, members, subtasks, done, id, status, priority, mode, time: initialTime } = params;
    const [date, setDate] = useState(() => {
        const parsed = initialTime ? new Date(initialTime) : new Date();
        return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
    });
    const [AddTodo,{isLoading}] = useAddTodosMutation();
    const [updateTodo, { isLoading: isUpdating }] = useUpdateTodoMutation();

    const formattedDate = date.toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric"
    });

    const handleSubmit = async () => {
        if (!title?.trim() || !summary?.trim() || !description?.trim()) {
            Alert.alert("Missing details", "Add a title, category, and description before continuing.");
            return;
        }

        const subtasksCount = Number(subtasks ?? 0);
        const doneCount = Number(done ?? 0);
        if (!Number.isInteger(subtasksCount) || subtasksCount < 0 || !Number.isInteger(doneCount) || doneCount < 0 || doneCount > subtasksCount) {
            Alert.alert("Check subtask counts", "Completed subtasks must be a whole number between zero and the total.");
            return;
        }
        const todoStatus = Object.values(TodoStatus).find((value) => value === status) ?? TodoStatus.OFF_TRACK;
        const taskPriority = (["Low", "Medium", "High"] as TaskPriority[]).find((value) => value === priority) ?? "Low";
        const taskMembers = (members ?? "").split(",").map((member) => member.trim()).filter(Boolean);
        const fields = {
            title: title.trim(),
            summary: summary.trim(),
            description: description.trim(),
            time: formattedDate,
            status: todoStatus,
            members: taskMembers,
            subtasks: subtasksCount,
            done: doneCount,
            priority: taskPriority,
        };
        try {
            if (mode === 'edit' && id) {
                await updateTodo({ id, DTO: fields }).unwrap();
                Alert.alert("Saved", "Your task has been updated.");
                router.replace("/(tabs)/Todos");
                return;
            }
            await AddTodo(fields).unwrap();
            Alert.alert("Success", "Todo added successfully");
            router.push("../(tabs)/Todos"); 
        } catch (error: any) {
            Alert.alert("Error", error?.data?.message || "Failed to add todo");
        }
    }

    return (
        <GLinearGradient>
      <View className="flex flex-col py-10 px-4">
        <TouchableOpacity className="py-5" onPress={() => router.back()}>
            <Image source={back} className="w-10 h-10" />
        </TouchableOpacity>
        <View className='flex flex-col gap-6'>
             <Text className="text-xl font-bold text-white">{mode === 'edit' ? 'Update task deadline' : 'Choose task deadline'}</Text>
             <Calendar date={date} onSelect={nextDate => setDate(nextDate)} className='bg-white'/>
             <FormButton name={mode === 'edit' ? 'Save changes' : 'Create task'} onPress={handleSubmit} disabled={isLoading || isUpdating}/>
         </View>
      </View>
      </GLinearGradient>
    )
}
