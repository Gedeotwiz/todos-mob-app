# Taskboard

Taskboard is an Expo and React Native todo app. Users can create an account, sign in, manage tasks by status, edit task details and due dates, update their profile, and recover a password.

## Run locally

```bash
npm install
npx expo start
```

Use the Expo terminal shortcuts to open the app in an Android emulator, iOS simulator, or web browser.

## App flow

- `app/index.tsx` checks the saved session and routes to sign in or the task board.
- `app/(tabs)` contains the task board, status list, due dates, and settings.
- `app/auth` contains account and profile flows.
- `app/todos` contains create, edit, and detail screens.
- `components/Redux/auth/api.slice.ts` connects the app to the API and maps backend task fields to the app’s todo model.

Run `npx tsc --noEmit` and `npx expo lint` to check types and lint rules.
