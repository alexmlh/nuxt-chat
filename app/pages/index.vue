<template>
  <UContainer class="page-container">
    <h1 class="title">Nuxt Chat</h1>
    <UButton to="/chat" class="button"> Sart Chat </UButton>
  </UContainer>
</template>

<style scoped>
.page-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  justify-content: center;
  align-items: center;
}
.title {
  font-size: 2.25rem;
  font-weight: bold;
}

.buttom {
  margin-top: 1rem;
}
</style>
