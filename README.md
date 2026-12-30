# surimu

✨ A simple starter kit for SvelteKit.

The kit includes:

- [SvelteKit 3](https://svelte.dev/docs/kit) and Svelte 5, with TypeScript 7
- [Vite 8](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Vitest 5](https://vitest.dev) for unit tests and component tests
- [Playwright](https://playwright.dev) for end-to-end tests
- [Oxlint and Oxfmt](https://oxc.rs), with the anti-slop lint rules
- [`AGENTS.md`](./AGENTS.md), which contains the instructions for coding agents

## Installation

You must have [Bun](https://bun.sh) and Node 22.17 or a newer version.

1. Install the packages: `bun install`
2. Install the test browser: `bunx playwright install chromium`
3. Start the development server: `bun run dev`

## Checks

To do all the checks at the same time, use this command:

```bash
bun run verify
```

To do one check, use one of these commands:

| Command            | Function                                                                      |
| ------------------ | ----------------------------------------------------------------------------- |
| `bun run check`    | Finds type errors, Svelte warnings, and accessibility errors                  |
| `bun run lint`     | Finds lint errors. `bun run lint:fix` corrects some of them                   |
| `bun run format`   | Formats the files. `bun run format:check` only finds errors                   |
| `bun run test`     | Does the Vitest tests. `bun run test:watch` does them again after each change |
| `bun run test:e2e` | Does the Playwright tests on a production build                               |

## Editors

For Zed, do these steps:

1. Install the packages with `bun install`.
2. Install the Svelte extension.
3. Open the project in Zed.
4. If Zed shows a message about trust, trust the project.
5. To see lint errors in the editor, install the [Oxc extension](https://zed.dev/extensions/oxc).

The `.zed/settings.json` file makes Zed use TypeScript 7 and Oxfmt from the project.

For other editors, do these steps:

1. Use the TypeScript server from `node_modules`.
2. Set the `runExternalCode` initialization option of the server to `true`.
3. Set Oxfmt as the formatter.

## Agent skills

The official [Svelte skills](https://svelte.dev/docs/ai/skills) are in `.agents/skills`. Claude Code
reads only `.claude/skills`. Thus, `.claude/skills` is a symlink to `.agents/skills`.

**CAUTION: Examine a skill before you install it. Some public skills contain malware.**

- Get skills only from the repository of a known owner. Do not use the lists on skills.sh.
- To update the installed skills, enter `bunx skills update -p`. Then, read the full diff before you
  commit it.

The `.mcp.json` file connects Claude Code to the Svelte documentation server. For other clients,
refer to the [Svelte instructions](https://svelte.dev/docs/ai/remote-setup).

## Production build

1. Make the build: `bun run build`
2. Examine the build in a browser: `bun run preview`

The kit uses `adapter-auto`, which automatically finds some hosting platforms. When you know your
platform, set the applicable [adapter](https://svelte.dev/docs/kit/adapters) in `vite.config.ts`.

The `vite.config.ts` file enables remote functions and `await` in components. These two SvelteKit
functions are experimental.
