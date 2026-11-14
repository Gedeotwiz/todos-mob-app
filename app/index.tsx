import { MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

type TokenPayload = { exp?: number };

export default function EntryScreen() {
  const router = useRouter();

  useEffect(() => {
    let active = true;
    const openApp = async () => {
      let destination: "/auth/Login" | "/Home" = "/auth/Login";
      try {
        const token = await AsyncStorage.getItem("token");
        if (token) {
          const payload = jwtDecode<TokenPayload>(token);
          if (payload.exp && payload.exp * 1000 > Date.now()) destination = "/Home";
          else await AsyncStorage.removeItem("token");
        }
      } catch {
        await AsyncStorage.removeItem("token");
      }
      if (active) router.replace(destination);
    };
    void openApp();
    return () => { active = false; };
  }, [router]);

  return (
    <View style={styles.screen}>
      <View style={styles.logo}><MaterialCommunityIcons name="check" size={30} color="white" /></View>
      <Text style={styles.brand}>taskboard<Text style={styles.dot}>.</Text></Text>
      <Text style={styles.caption}>Make room for what matters.</Text>
      <ActivityIndicator color="#a995ff" style={styles.loader} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#2c2748", alignItems: "center", justifyContent: "center" },
  logo: { width: 62, height: 62, borderRadius: 20, backgroundColor: "#7958ed", alignItems: "center", justifyContent: "center", marginBottom: 16 },
  brand: { fontSize: 29, fontWeight: "700", color: "white", letterSpacing: -0.8 }, dot: { color: "#a995ff" },
  caption: { color: "#c5c1d7", fontSize: 13, marginTop: 7 }, loader: { marginTop: 28 },
});
