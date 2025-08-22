<template>
  <div class="auth-wrapper">
    <slot />
  </div>
</template>

<script setup>
// 此 layout 不包含 AppHeader，適用於 login/signup 頁面
</script>

<style scoped>
.auth-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8fafc;
}
</style>
