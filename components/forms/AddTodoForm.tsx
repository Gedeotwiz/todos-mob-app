import { TodoStatus } from "@/components/Redux/types/enum";
import { TaskPriority } from "@/components/Redux/types/integration.type";
import { Input } from "@ui-kitten/components";
import { Formik } from "formik";
import { Pressable, Text, View } from "react-native";
import FormButton from "./FormButton";

export interface TodoFormValues {
  title: string;
  summary: string;
  description: string;
  members: string;
  subtasks: string;
  done: string;
  status: TodoStatus;
  priority: TaskPriority;
}

interface Props {
  onPress: (data: TodoFormValues) => void;
  initialValues?: TodoFormValues;
  buttonLabel?: string;
}

const statusOptions = [
  { label: "To do", value: TodoStatus.OFF_TRACK },
  { label: "In progress", value: TodoStatus.ON_TRACK },
  { label: "Done", value: TodoStatus.DONE },
];
const priorityOptions: TaskPriority[] = ["Low", "Medium", "High"];
const initialValues: TodoFormValues = {
  title: "",
  summary: "",
  description: "",
  members: "",
  subtasks: "0",
  done: "0",
  status: TodoStatus.OFF_TRACK,
  priority: "Low",
};

export default function AddTodoForm({ onPress, initialValues: initialFormValues, buttonLabel }: Props) {
  return (
    <Formik<TodoFormValues>
      initialValues={initialFormValues ?? initialValues}
      validate={(values) => {
        const errors: Partial<Record<keyof TodoFormValues, string>> = {};
        if (!values.title.trim()) errors.title = "Task title is required.";
        if (!values.summary.trim()) errors.summary = "Category is required.";
        if (!values.description.trim()) errors.description = "Description is required.";

        const subtasks = Number(values.subtasks);
        const done = Number(values.done);
        if (!Number.isInteger(subtasks) || subtasks < 0) errors.subtasks = "Enter a whole number of 0 or more.";
        if (!Number.isInteger(done) || done < 0) errors.done = "Enter a whole number of 0 or more.";
        else if (Number.isInteger(subtasks) && done > subtasks) errors.done = "Completed subtasks cannot exceed the total.";
        return errors;
      }}
      onSubmit={(values) => onPress(values)}
    >
      {({ values, errors, touched, handleBlur, handleChange, handleSubmit, setFieldValue }) => (
        <View className="flex flex-col gap-4">
          <View>
            <Input
              placeholder="e.g. Prepare sprint review"
              value={values.title}
              onChangeText={handleChange("title")}
              onBlur={handleBlur("title")}
              label="Task title *"
              status={touched.title && errors.title ? "danger" : "basic"}
            />
            {touched.title && errors.title ? <Text className="mt-1 text-xs text-red-600">{errors.title}</Text> : null}
          </View>
          <View>
            <Input
              placeholder="e.g. Planning"
              value={values.summary}
              onChangeText={handleChange("summary")}
              onBlur={handleBlur("summary")}
              label="Category *"
              status={touched.summary && errors.summary ? "danger" : "basic"}
            />
            {touched.summary && errors.summary ? <Text className="mt-1 text-xs text-red-600">{errors.summary}</Text> : null}
          </View>
          <View>
            <Input
              placeholder="Add details, notes, or steps..."
              multiline
              textStyle={{ minHeight: 92, textAlignVertical: "top" }}
              value={values.description}
              onChangeText={handleChange("description")}
              onBlur={handleBlur("description")}
              label="Description *"
              status={touched.description && errors.description ? "danger" : "basic"}
            />
            {touched.description && errors.description ? <Text className="mt-1 text-xs text-red-600">{errors.description}</Text> : null}
          </View>
          <Input
            placeholder="Member IDs, separated by commas"
            value={values.members}
            onChangeText={handleChange("members")}
            onBlur={handleBlur("members")}
            label="Members (optional)"
          />
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Input
                keyboardType="number-pad"
                value={values.subtasks}
                onChangeText={handleChange("subtasks")}
                onBlur={handleBlur("subtasks")}
                label="Subtasks"
                status={touched.subtasks && errors.subtasks ? "danger" : "basic"}
              />
              {touched.subtasks && errors.subtasks ? <Text className="mt-1 text-xs text-red-600">{errors.subtasks}</Text> : null}
            </View>
            <View className="flex-1">
              <Input
                keyboardType="number-pad"
                value={values.done}
                onChangeText={handleChange("done")}
                onBlur={handleBlur("done")}
                label="Completed"
                status={touched.done && errors.done ? "danger" : "basic"}
              />
              {touched.done && errors.done ? <Text className="mt-1 text-xs text-red-600">{errors.done}</Text> : null}
            </View>
          </View>
          <View>
            <Text className="mb-2 text-sm font-semibold text-[#25213d]">Status</Text>
            <View className="flex-row flex-wrap gap-2">
              {statusOptions.map((option) => (
                <Pressable
                  key={option.value}
                  onPress={() => void setFieldValue("status", option.value)}
                  className={`rounded-lg border px-3 py-2 ${values.status === option.value ? "border-violet-600 bg-violet-100" : "border-gray-300 bg-white"}`}
                >
                  <Text className={values.status === option.value ? "font-semibold text-violet-700" : "text-gray-600"}>{option.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>
          <View>
            <Text className="mb-2 text-sm font-semibold text-[#25213d]">Priority</Text>
            <View className="flex-row gap-2">
              {priorityOptions.map((priority) => (
                <Pressable
                  key={priority}
                  onPress={() => void setFieldValue("priority", priority)}
                  className={`flex-1 items-center rounded-lg border px-3 py-2 ${values.priority === priority ? "border-violet-600 bg-violet-100" : "border-gray-300 bg-white"}`}
                >
                  <Text className={values.priority === priority ? "font-semibold text-violet-700" : "text-gray-600"}>{priority}</Text>
                </Pressable>
              ))}
            </View>
          </View>
          <FormButton name={buttonLabel ?? "Continue to due date"} onPress={() => void handleSubmit()} />
        </View>
      )}
    </Formik>
  );
}
