import { defineConfig } from 'oxfmt';

export default defineConfig({
  printWidth: 100,
  singleQuote: true,
  trailingComma: 'none',
  sortImports: true,
  sortTailwindcss: { stylesheet: './src/routes/layout.css' },
  ignorePatterns: [
    '.agents/**',
    '.claude/**',
    '.codex/**',
    '.cursor/**',
    '.gemini/**',
    '.opencode/**',
    'tools/oxlint/anti-slop/**'
  ]
});
