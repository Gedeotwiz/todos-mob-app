import AsyncStorage from '@react-native-async-storage/async-storage';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { TodoStatus } from '../types/enum';
import {
  AddTodo,
  BackendTask,
  BackendTaskInput,
  BackendTaskStatus,
  BackendTaskUpdate,
  CreateUserInput,
  GetTodosApiResponse,
  IAPIResponse,
  LoginInput,
  LoginOutput,
  TodoResponse,
  UpdateTodos,
  UpdateUser,
  UserProfile,
} from '../types/integration.type';

const TASKS_API = 'https://task-board-server-73bb.onrender.com/api/';

function toBackendDate(value: string): string {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  return match ? `${match[3]}-${match[1]}-${match[2]}` : value;
}

function toAppDate(value: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  return match ? `${match[2]}/${match[3]}/${match[1]}` : value;
}

function toBackendStatus(status: TodoStatus): BackendTaskStatus {
  if (status === TodoStatus.DONE) return 'done';
  if (status === TodoStatus.ON_TRACK) return 'progress';
  return 'todo';
}

function toBackendTaskInput(todo: AddTodo): BackendTaskInput {
  return {
    title: todo.title,
    category: todo.summary || 'General',
    description: todo.description,
    status: toBackendStatus(todo.status),
    due: toBackendDate(todo.time),
    members: todo.members,
    subtasks: todo.subtasks,
    done: todo.done,
    priority: todo.priority,
  };
}

function toBackendTaskUpdate(todo: UpdateTodos): BackendTaskUpdate {
  return toBackendTaskInput(todo);
}

function toTodo(task: BackendTask): TodoResponse {
  return {
    id: task.id,
    title: task.title,
    summary: task.category === 'General' ? '' : task.category,
    description: task.description,
    time: toAppDate(task.due),
    status:
      task.status === 'done'
        ? TodoStatus.DONE
        : task.status === 'progress'
          ? TodoStatus.ON_TRACK
          : TodoStatus.OFF_TRACK,
    members: task.members,
    subtasks: task.subtasks,
    done: task.done,
    priority: task.priority,
  };
}

function toTodosResponse(tasks: BackendTask[]): GetTodosApiResponse {
  return {
    message: 'Tasks loaded',
    payload: { data: tasks.map(toTodo), total: tasks.length },
  };
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: TASKS_API,
    prepareHeaders: async (headers) => {
      const token = await AsyncStorage.getItem('token');
      if (token) headers.set('Authorization', `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ['GET_TODO', 'GET_USER'],
  endpoints: (builder) => ({
    signUp: builder.mutation<IAPIResponse<null>, CreateUserInput>({
      query: (body) => ({ url: 'members', method: 'POST', body }),
    }),
    login: builder.mutation<LoginOutput, LoginInput>({
      query: (body) => ({ url: 'members/login', method: 'POST', body }),
    }),
    userLoggedIn: builder.query<IAPIResponse<UserProfile>, void>({
      query: () => 'users/me',
      providesTags: [{ type: 'GET_USER', id: 'LIST' }],
    }),
    addTodos: builder.mutation<TodoResponse, AddTodo>({
      query: (todo) => ({
        url: 'tasks',
        method: 'POST',
        body: toBackendTaskInput(todo),
      }),
      transformResponse: (task: BackendTask) => toTodo(task),
      invalidatesTags: [{ type: 'GET_TODO', id: 'LIST' }],
    }),
    getTodos: builder.query<GetTodosApiResponse, void>({
      query: () => ({ url: 'tasks', method: 'GET' }),
      transformResponse: (tasks: BackendTask[]) => toTodosResponse(tasks),
      providesTags: [{ type: 'GET_TODO', id: 'LIST' }],
    }),
    getTodosByStatus: builder.query<GetTodosApiResponse, { status: TodoStatus }>({
      query: () => ({ url: 'tasks', method: 'GET' }),
      transformResponse: (tasks: BackendTask[], _meta, { status }) =>
        toTodosResponse(tasks.filter((task) => toTodo(task).status === status)),
      providesTags: [{ type: 'GET_TODO', id: 'LIST' }],
    }),
    updateTodo: builder.mutation<
      { message: string; payload: TodoResponse },
      { id: string; DTO: UpdateTodos }
    >({
      query: ({ id, DTO }) => ({
        url: `tasks/${encodeURIComponent(id)}`,
        method: 'PATCH',
        body: toBackendTaskUpdate(DTO),
      }),
      transformResponse: (task: BackendTask) => ({
        message: 'Todo updated successfully',
        payload: toTodo(task),
      }),
      invalidatesTags: [{ type: 'GET_TODO', id: 'LIST' }],
    }),
    uploadImage: builder.mutation<{ url: string }, FormData>({
      query: (body) => ({ url: 'users/upload-image', method: 'POST', body }),
    }),
    updateUserProfile: builder.mutation<IAPIResponse<UserProfile>, FormData | UpdateUser>({
      query: (body) => ({ url: '/users/me', method: 'PATCH', body }),
      invalidatesTags: [{ type: 'GET_USER', id: 'LIST' }],
    }),
    forgotPassword: builder.mutation<{ message: string }, { email: string }>({
      query: (body) => ({ url: 'members/forgot-password', method: 'POST', body }),
    }),
    verifyOtp: builder.mutation<{ message: string }, { email: string; otp: string }>({
      query: (body) => ({ url: 'members/verify-otp', method: 'POST', body }),
    }),
    changePassword: builder.mutation<
      { message: string },
      { email: string; otp: string; newPassword: string }
    >({
      query: (body) => ({ url: 'members/reset-password', method: 'POST', body }),
    }),
    deleteTodo: builder.mutation<void, { id: string }>({
      query: ({ id }) => ({
        url: `tasks/${encodeURIComponent(id)}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'GET_TODO', id: 'LIST' }],
    }),
  }),
});

export const {
  useSignUpMutation,
  useLoginMutation,
  useUserLoggedInQuery,
  useAddTodosMutation,
  useGetTodosQuery,
  useGetTodosByStatusQuery,
  useUpdateTodoMutation,
  useUpdateUserProfileMutation,
  useUploadImageMutation,
  useForgotPasswordMutation,
  useVerifyOtpMutation,
  useChangePasswordMutation,
  useDeleteTodoMutation,
} = authApi;
