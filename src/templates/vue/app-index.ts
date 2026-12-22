export function generateAppIndex(): string {
  return `import { VueQueryPlugin } from '@tanstack/vue-query';
import { createPinia } from 'pinia';
import { createApp } from 'vue';

import App from './App.vue';
import { queryClient, router } from './providers';

function startApp(): void {
  const app = createApp(App);

  app.use(createPinia());
  app.use(VueQueryPlugin, { queryClient });
  app.use(router);
  app.mount('#app');
}

// Start the app
// This allows for async initialization tasks before rendering, such as:
// - Setting up analytics
// - Fetching critical configuration
// - Initializing third-party services
// - Loading user preferences
startApp();
`;
}
