export function generateRouterTest(): string {
  return `import { mount } from '@vue/test-utils';

import App from '~app/App.vue';

import { router } from '.';

describe('router', () => {
  it('renders the welcome page at the root path', async () => {
    await router.push('/');

    const wrapper = mount(App, { global: { plugins: [router] } });

    expect(wrapper.text()).toBe('Welcome to your app!');
  });
});
`;
}
