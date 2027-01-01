# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-22

First release: the Vue version of [create-react-fsd-app](https://github.com/Anuarder/create-react-fsd-app).

- Modular Feature-Sliced Design: `app`, `pages`, `modules`, `features`, `entities` and `shared`, with FSD layers inside every module
- Vue 3.5, TypeScript 6.0, Vite 8, Tailwind CSS 4, TanStack Query 5, Pinia 4, Vue Router 5
- Vitest 5 with Vue Test Utils, ESLint 10, Prettier 3
- `eslint.boundaries.js`: ESLint checks the imports between layers, slices and modules
- `CLAUDE.md` project rules, `modular-fsd` and `clean-code` skills for Claude Code
- Optional git hooks for commit messages, linting and branch names
