import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import ChatScreen from "./screens/ChatScreen";
import ContactsScreen from "./screens/ContactsScreen";

type Tab = "chat" | "contacts";

export default function App() {
  const [tab, setTab] = useState<Tab>("chat");

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
        <StatusBar style="dark" />

        <View style={styles.switcher}>
          <Pressable
            style={[styles.tabButton, tab === "chat" && styles.tabActive]}
            onPress={() => setTab("chat")}
          >
            <Text style={[styles.tabLabel, tab === "chat" && styles.tabLabelActive]}>
              Part A — Chat
            </Text>
          </Pressable>
          <Pressable
            style={[styles.tabButton, tab === "contacts" && styles.tabActive]}
            onPress={() => setTab("contacts")}
          >
            <Text style={[styles.tabLabel, tab === "contacts" && styles.tabLabelActive]}>
              Part B — Contacts
            </Text>
          </Pressable>
        </View>

        <View style={styles.content}>
          {tab === "chat" ? <ChatScreen /> : <ContactsScreen />}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  switcher: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 4,
    padding: 4,
    borderRadius: 12,
    backgroundColor: "#f0f3f5",
    gap: 4,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 9,
    alignItems: "center",
  },
  tabActive: {
    backgroundColor: "#1a5276",
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#566573",
  },
  tabLabelActive: {
    color: "#fff",
  },
  content: {
    flex: 1,
  },
});
