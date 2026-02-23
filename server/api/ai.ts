export default defineEventHandler(async (event) => {
  await new Promise((resolve) =>
    setTimeout(() => {
      resolve(null);
    }, 1000),
  );

  const body = await readBody(event);
  const { messages } = body;
  const id = messages.length.toString();
  const lastMessage = messages[messages.length - 1];

  return {
    id,
    role: "assistant",
    content: `(server you said): ${lastMessage.content}`,
  };
});
