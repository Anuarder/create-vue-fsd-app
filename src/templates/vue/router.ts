export function generateRouter(): string {
  return `import { createRouter, createWebHistory } from 'vue-router';

import WelcomePage from './WelcomePage.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: WelcomePage,
    },
    // Add more routes here, for example:
    // {
    //   path: '/about',
    //   component: () => import('~modules/about/pages/about/ui/AboutPage.vue'),
    // },
    // {
    //   path: '/users/:id',
    //   component: () => import('~modules/user/pages/profile/ui/ProfilePage.vue'),
    //   props: true,
    // },
  ],
});
`;
}
