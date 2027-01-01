import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

import { generateClaudeRules } from './templates/claude-rules';
import { generateCleanCodeSkill } from './templates/clean-code-skill';
import { generateEnvFile, generateEnvTemplate } from './templates/env';
import { generateEslintBoundaries } from './templates/eslint-boundaries';
import { generateEslintConfig } from './templates/eslint-config';
import {
  generateCommitMsgHook,
  generateFrontendLintScript,
  generateGitHooksReadme,
  generatePostCheckoutHook,
  generatePostCheckoutHookWithoutBranchNaming,
  generatePreCommitHook,
} from './templates/git-hooks';
import { generateGitignore } from './templates/gitignore';
import { generateIndexHtml } from './templates/index-html';
import { generateModularFsdSkill } from './templates/modular-fsd-skill';
import { generateModulesReadme } from './templates/modules-readme';
import { generateNpmrc } from './templates/npmrc';
import { generatePackageJson } from './templates/package-json';
import { generatePrettierConfig } from './templates/prettier-config';
import { generateSharedConfig } from './templates/shared/config';
import { generateStylesCss } from './templates/styles-css';
import { generateTsConfig } from './templates/tsconfig';
import { generateTsConfigApp } from './templates/tsconfig-app';
import { generateTsConfigNode } from './templates/tsconfig-node';
import { generateViteConfig } from './templates/vite-config';
import { generateViteEnv } from './templates/vite-env';
import { generateViteSvg } from './templates/vite-svg';
import { generateVitestConfig } from './templates/vitest-config';
import { generateAppComponent } from './templates/vue/app-component';
import { generateAppIndex } from './templates/vue/app-index';
import { generateProvidersIndex } from './templates/vue/providers-index';
import { generateQueryClient } from './templates/vue/query-client';
import { generateRouter } from './templates/vue/router';
import { generateRouterTest } from './templates/vue/router-test';
import { generateWelcomePage } from './templates/vue/welcome-page';

export interface ProjectConfig {
  projectName: string;
  useGitHooks: boolean;
  /** Set only when branch names must be validated. */
  ticketPrefix?: string;
}

/** Project-relative path → file content. */
type ProjectFiles = Record<string, string>;

function getProjectFiles(projectName: string): ProjectFiles {
  const sharedConfig = generateSharedConfig();

  return {
    'CLAUDE.md': generateClaudeRules(projectName),
    '.gitignore': generateGitignore(),
    'package.json': generatePackageJson(projectName),
    '.npmrc': generateNpmrc(),
    '.prettierrc': generatePrettierConfig(),
    'eslint.config.js': generateEslintConfig(),
    'eslint.boundaries.js': generateEslintBoundaries(),
    'tsconfig.json': generateTsConfig(),
    'tsconfig.app.json': generateTsConfigApp(),
    'tsconfig.node.json': generateTsConfigNode(),
    'vite.config.ts': generateViteConfig(),
    'vitest.config.ts': generateVitestConfig(),
    '.env': generateEnvFile(),
    '.env.example': generateEnvTemplate(),
    'public/vite.svg': generateViteSvg(),

    'src/vite-env.d.ts': generateViteEnv(),
    'src/app/index.html': generateIndexHtml(projectName),
    'src/app/index.ts': generateAppIndex(),
    'src/app/App.vue': generateAppComponent(),
    'src/app/css/styles.css': generateStylesCss(),
    'src/app/providers/index.ts': generateProvidersIndex(),
    'src/app/providers/routes/index.ts': generateRouter(),
    'src/app/providers/routes/router.test.ts': generateRouterTest(),
    'src/app/providers/routes/WelcomePage.vue': generateWelcomePage(),
    'src/app/providers/tanstack-query/index.ts': generateQueryClient(),

    'src/entities/.gitkeep': '',
    'src/modules/README.md': generateModulesReadme(),

    'src/shared/config/index.ts': sharedConfig.index,
    'src/shared/config/env.ts': sharedConfig.env,
    'src/shared/api/.gitkeep': '',
    'src/shared/assets/.gitkeep': '',
    'src/shared/lib/.gitkeep': '',
    'src/shared/ui/.gitkeep': '',
  };
}

function getSkillFiles(skillName: string, files: Record<string, string>): ProjectFiles {
  return Object.fromEntries(
    Object.entries(files).map(([path, content]) => [`.claude/skills/${skillName}/${path}`, content])
  );
}

function getGitHookFiles(ticketPrefix?: string): ProjectFiles {
  return {
    'git-hooks/commit-msg': generateCommitMsgHook(),
    'git-hooks/pre-commit': generatePreCommitHook(),
    'git-hooks/post-checkout': ticketPrefix
      ? generatePostCheckoutHook(ticketPrefix)
      : generatePostCheckoutHookWithoutBranchNaming(),
    'git-hooks/utils/lint.sh': generateFrontendLintScript(),
    'git-hooks/README.md': generateGitHooksReadme(ticketPrefix),
  };
}

export async function createProject(projectDir: string, config: ProjectConfig): Promise<void> {
  const files: ProjectFiles = {
    ...getProjectFiles(config.projectName),
    ...getSkillFiles('clean-code', generateCleanCodeSkill()),
    ...getSkillFiles('modular-fsd', generateModularFsdSkill()),
    ...(config.useGitHooks ? getGitHookFiles(config.ticketPrefix) : {}),
  };

  for (const [path, content] of Object.entries(files)) {
    const filePath = join(projectDir, path);

    await mkdir(dirname(filePath), { recursive: true });
    await writeFile(filePath, content);
  }
}
