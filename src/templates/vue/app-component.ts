export function generateAppComponent(): string {
  return `<script setup lang="ts">
import { RouterView } from 'vue-router';
</script>

<template>
  <RouterView />
</template>
`;
}
