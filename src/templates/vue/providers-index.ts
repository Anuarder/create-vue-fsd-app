export function generateProvidersIndex(): string {
  return `export { router } from './routes';
export { queryClient } from './tanstack-query';
`;
}
