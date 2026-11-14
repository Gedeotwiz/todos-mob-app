import { TodoStatus } from "./enum";

/**
 * Wire model returned by the tasks API. The app converts this model to
 * TodoResponse in api.slice.ts because its UI uses different field names and
 * status values.
 */
export interface BackendTask {
  id: string;
  title: string;
  description: string;
  category: string;
  status: BackendTaskStatus;
  due: string;
  members: string[];
  subtasks: number;
  done: number;
  priority: "Low" | "Medium" | "High";
}

export type BackendTaskStatus = "todo" | "progress" | "done";
export type TaskPriority = "Low" | "Medium" | "High";

export interface BackendTaskInput {
  title: string;
  description: string;
  category: string;
  status: BackendTaskStatus;
  due: string;
  members: string[];
  subtasks: number;
  done: number;
  priority: TaskPriority;
}

export type BackendTaskUpdate = BackendTaskInput;

// Authentication and profile request models used by the members/users routes.
export interface CreateUserInput {
  names: string;
  email: string;
  phone: string;
  password: string;
}

export interface IAPIResponse<T> {
  message: string;
  payload: T;
  translatedMessage?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface LoginOutput {
  token: string;
}

// App-facing todo input/model. The API slice maps these to/from BackendTask.
export interface AddTodo {
  title: string;
  summary: string;
  description: string;
  time: string;
  status: TodoStatus;
  members: string[];
  subtasks: number;
  done: number;
  priority: TaskPriority;
}

export interface TodoResponse {
  id: string;
  title: string;
  summary: string;
  description: string;
  time: string;
  status: TodoStatus;
  members: string[];
  subtasks: number;
  done: number;
  priority: TaskPriority;
  userId?: string;
}

export interface GetTodosApiResponse {
  message: string;
  payload: {
    data: TodoResponse[];
    total?: number;
  };
}

export interface UpdateTodos {
  title: string;
  summary: string;
  description: string;
  time: string;
  status: TodoStatus;
  members: string[];
  subtasks: number;
  done: number;
  priority: TaskPriority;
}

export interface UpdateUser {
  names: string;
  email: string;
  phone: string;
  image?: string;
}

export interface UserProfile {
  names: string;
  email: string;
  phone: string;
  image?: string;
}
