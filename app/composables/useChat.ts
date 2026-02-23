import type { ChatMessage, Chat } from "../types";
import { MOCK_CHAT } from "./mockData";

export default function useChat() {
  const chat = ref<Chat>(MOCK_CHAT);
  const messages = computed<ChatMessage[]>(() => chat.value.messages);

  function createMassage(
    message: string,
    role: ChatMessage["role"],
  ): ChatMessage {
    const id = messages.value.toString();
    return {
      id,
      role,
      content: message,
    };
  }

  async function sendMessage(message: string) {
    messages.value.push(createMassage(message, "user"));

    const data = await $fetch<ChatMessage>("api/ai", {
      method: "POST",
      body: {
        messages: messages.value,
      },
    });

    messages.value.push(data);
  }

  return {
    chat,
    messages,
    sendMessage,
  };
}
