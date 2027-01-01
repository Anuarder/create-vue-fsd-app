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
    //   component: () => import('~modules/about').then((module) => module.AboutPage),
    // },
    // {
    //   path: '/users/:id',
    //   component: () => import('~modules/user').then((module) => module.ProfilePage),
    //   props: true,
    // },
  ],
});
`;
}
