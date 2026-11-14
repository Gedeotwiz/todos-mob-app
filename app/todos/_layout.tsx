import AsyncStorage from "@react-native-async-storage/async-storage";
import { jwtDecode } from "jwt-decode";
import { Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";

export default function TodoLayout() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let active = true;
    const checkSession = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        const payload = token ? jwtDecode<{ exp?: number }>(token) : null;
        if (!payload?.exp || payload.exp * 1000 <= Date.now()) {
          await AsyncStorage.removeItem("token");
          if (active) router.replace("/auth/Login");
          return;
        }
        if (active) setAuthorized(true);
      } catch {
        await AsyncStorage.removeItem("token");
        if (active) router.replace("/auth/Login");
      }
    };
    void checkSession();
    return () => { active = false; };
  }, [router]);

  if (!authorized) return null;
  return <Stack screenOptions={{ headerShown: false }} />;
}
