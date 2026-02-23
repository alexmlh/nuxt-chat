<script setup lang="ts">
const { chat, messages, sendMessage } = useChat();
useHead({
  title: chat.value.title,
});

const typing = ref(false);

async function handleSendMessage(message: string) {
  typing.value = true;
  await sendMessage(message);
  typing.value = false;
}
</script>

<template>
  <ChatWindow :typing :chat :messages @send-message="handleSendMessage" />
</template>
