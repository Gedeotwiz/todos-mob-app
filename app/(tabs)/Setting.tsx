import { MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const palette = { ink: "#25213d", purple: "#7152e8", page: "#f7f8fc", muted: "#858ba2", line: "#e8e9f0" };

export default function SettingScreen() {
  const router = useRouter();

  const logout = async () => {
    try {
      await AsyncStorage.removeItem("token");
      router.replace("/auth/Login");
    } catch {
      Alert.alert("Could not log out", "Please try again.");
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}><Text style={styles.eyebrow}>YOUR ACCOUNT</Text><Text style={styles.title}>Settings</Text><Text style={styles.subtitle}>Manage your profile and preferences.</Text></View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable style={styles.profileCard} onPress={() => router.push("/auth/EditProfile")}>
          <View style={styles.avatar}><MaterialCommunityIcons name="account" size={25} color="#7152e8" /></View>
          <View style={{ flex: 1 }}><Text style={styles.profileTitle}>Personal settings</Text><Text style={styles.profileSubtitle}>Keep your account up to date</Text></View>
          <MaterialCommunityIcons name="chevron-right" size={22} color="#a5a8b8" />
        </Pressable>
        <Pressable style={styles.logout} onPress={logout}><MaterialCommunityIcons name="logout" size={19} color="#d95161" /><Text style={styles.logoutText}>Log out</Text></Pressable>
        <Text style={styles.version}>TASKBOARD  ·  YOUR DAY, IN ORDER</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.page }, header: { backgroundColor: "#2c2748", paddingHorizontal: 20, paddingTop: 24, paddingBottom: 25 },
  eyebrow: { color: "#aaa1d5", fontSize: 10, fontWeight: "700", letterSpacing: 1.3 }, title: { color: "white", fontSize: 27, fontWeight: "700", marginTop: 7, letterSpacing: -0.7 }, subtitle: { color: "#c6c2d8", fontSize: 12, marginTop: 3 },
  content: { padding: 18, paddingBottom: 34 }, profileCard: { backgroundColor: "white", borderWidth: 1, borderColor: palette.line, borderRadius: 15, padding: 15, flexDirection: "row", alignItems: "center", gap: 12 }, avatar: { width: 45, height: 45, borderRadius: 14, backgroundColor: "#eeeaff", alignItems: "center", justifyContent: "center" }, profileTitle: { color: palette.ink, fontWeight: "700", fontSize: 14 }, profileSubtitle: { color: palette.muted, fontSize: 11, marginTop: 3 },
  logout: { marginTop: 20, height: 49, borderRadius: 13, backgroundColor: "#fff1f1", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 }, logoutText: { color: "#d95161", fontWeight: "700", fontSize: 13 }, version: { color: "#a1a4b4", fontSize: 9, fontWeight: "700", letterSpacing: 1, textAlign: "center", marginTop: 25 },
});
