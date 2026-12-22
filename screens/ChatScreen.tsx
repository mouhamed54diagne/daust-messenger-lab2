import { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { Image } from "expo-image";

type Message = {
  id: string;
  text: string;
  mine: boolean;
};

const START_MESSAGES: Message[] = [
  { id: "1", text: "Hi!", mine: false },
  { id: "2", text: "Hello 👋", mine: true },
  { id: "3", text: "Ready for Lab 2?", mine: false },
];

// Step 3 experiment — uncomment to test 300 messages:
// const START_MESSAGES: Message[] = Array.from({ length: 300 }, (_, i) => ({
//   id: String(i),
//   text: `Message number ${i + 1}`,
//   mine: i % 3 === 0,
// }));

function Bubble({ text, mine }: { text: string; mine: boolean }) {
  return (
    <View style={[styles.bubble, mine ? styles.bubbleMine : styles.bubbleTheirs]}>
      <Text style={[styles.bubbleText, mine && styles.bubbleTextMine]}>{text}</Text>
    </View>
  );
}

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>(START_MESSAGES);
  const [draft, setDraft] = useState("");

  function sendMessage() {
    const trimmed = draft.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      { id: String(Date.now()), text: trimmed, mine: true },
    ]);
    setDraft("");
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={60}
    >
      <View style={styles.header}>
        <Image
          source="https://i.pravatar.cc/100?u=c1"
          style={styles.avatar}
        />
        <Text style={styles.headerName}>Awa Diop</Text>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => <Bubble text={item.text} mine={item.mine} />}
        ListEmptyComponent={
          <Text style={styles.empty}>No messages yet. Say hello.</Text>
        }
        ListHeaderComponent={
          messages.length > 0 ? (
            <Text style={styles.dateLabel}>Today</Text>
          ) : null
        }
        style={styles.messages}
        contentContainerStyle={{ paddingVertical: 8 }}
      />

      <View style={styles.composer}>
        <TextInput
          style={styles.input}
          placeholder="Message…"
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={sendMessage}
          returnKeyType="send"
        />
        <Pressable style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendIcon}>➤</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e5e5",
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#e9ecef",
  },
  headerName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1c2833",
  },
  messages: {
    flex: 1,
    paddingHorizontal: 16,
  },
  dateLabel: {
    textAlign: "center",
    color: "#888",
    fontSize: 12,
    paddingBottom: 8,
  },
  empty: {
    textAlign: "center",
    color: "#888",
    paddingVertical: 32,
  },
  bubble: {
    maxWidth: "78%",
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 16,
    marginVertical: 4,
  },
  bubbleMine: {
    alignSelf: "flex-end",
    backgroundColor: "#1a5276",
    borderBottomRightRadius: 4,
  },
  bubbleTheirs: {
    alignSelf: "flex-start",
    backgroundColor: "#eef2f5",
    borderBottomLeftRadius: 4,
  },
  bubbleText: {
    fontSize: 15,
    color: "#1c2833",
  },
  bubbleTextMine: {
    color: "#fff",
  },
  composer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#e5e5e5",
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    paddingHorizontal: 14,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1a5276",
    alignItems: "center",
    justifyContent: "center",
  },
  sendIcon: {
    color: "#fff",
    fontSize: 16,
  },
});
