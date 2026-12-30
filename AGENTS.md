# surimu

This project is a starter kit for SvelteKit. This file contains the instructions for coding agents.
The instructions for persons are in `README.md`.

## Before you complete a task

Make sure that `bun run verify` shows no errors. This command does all the checks and shows all the
errors together.

To do one check, use one of these commands:

| Command            | Function                                                                                       |
| ------------------ | ---------------------------------------------------------------------------------------------- |
| `bun run check`    | Finds type errors, Svelte compiler warnings, and accessibility errors                          |
| `bun run lint`     | Finds lint errors. `bun run lint:fix` corrects some of them                                    |
| `bun run format`   | Formats the files. `bun run format:check` only finds errors                                    |
| `bun run test`     | Does the Vitest tests one time. To do some of the tests, add a path: `bun run test src/routes` |
| `bun run test:e2e` | Makes a production build and does the Playwright tests on it                                   |

After you change a Svelte file, examine it with the Svelte autofixer:

```bash
bunx @sveltejs/mcp@0.1.31 svelte-autofixer ./src/routes/+page.svelte --async
```

The exit code is always 0, thus read the output. Correct the file until the output shows no issues.
The autofixer finds template errors that the other checks cannot find. For example, it finds
`{#each}` blocks that have no key. `bun run verify` does not include the autofixer.

The autofixer examines the code on this computer. It gets a list of documentation pages from
`svelte.dev`, but it does not send your code. Do not use the remote server, `mcp.svelte.dev`, because
it receives your code.

On a new computer, do these steps first:

1. Enter `bun install`.
2. Enter `bunx playwright install chromium`.

## Software

The project uses SvelteKit 3, Svelte 5 in runes mode, Vite 8, TypeScript 7, Tailwind CSS 4,
Vitest 5, Playwright, Oxlint, and Oxfmt. The package manager is Bun. The project does not use
ESLint, Prettier, or PostCSS.

These versions are possibly newer than your training data. Do not use only your memory. Read the
documentation:

- Before you write Svelte code, load the `svelte-core-bestpractices` skill.
- To find documentation, load the `svelte-code-writer` skill or use the `svelte` MCP server.
- To see the list of pages, enter `bunx @sveltejs/mcp@0.1.31 list-sections`.
- To get a page in Markdown, add `.md` to its URL:
  `https://svelte.dev/docs/kit/remote-functions.md`
- To see the changes from SvelteKit 2, read
  `https://svelte.dev/docs/kit/migrating-to-sveltekit-3.md`.

### SvelteKit 2 code that is incorrect in this project

If a skill shows the code in the first column, ignore it. Use the code in the second column.

| Incorrect                                | Correct                                                                 |
| ---------------------------------------- | ----------------------------------------------------------------------- |
| `svelte.config.js`                       | The options of `sveltekit()` in `vite.config.ts`                        |
| `$lib/foo`                               | `#lib/foo.ts`, with the file extension                                  |
| `$env/static/*`, `$env/dynamic/*`        | Variables in `src/env.ts`, from `$app/env/private` or `$app/env/public` |
| `$app/environment`                       | `$app/env`                                                              |
| `$app/stores`                            | `$app/state`                                                            |
| `json(data)` from `@sveltejs/kit`        | `Response.json(data)`                                                   |
| `error(404, { message, code })`          | `error(404, message, { code })`                                         |
| `redirect(307, 'https://elsewhere.com')` | `redirect(307, url, { external: true })`                                |
| `invalidateAll()`                        | `refreshAll()`                                                          |
| `src/params/*.ts` files                  | One `src/params.ts` file with `defineParams`                            |
| `tailwind.config.js`                     | `@theme` in `src/routes/layout.css`                                     |

## Location of code

- `src/routes` contains the pages, layouts, and endpoints. If only one route uses a component, put
  the component in the folder of that route.
- `src/lib` contains the shared code. Import each file directly, for example `#lib/foo.ts`. This
  folder has no barrel file.
- `*.remote.ts` files contain remote functions. The project enables remote functions and `await` in
  components. These functions are experimental. Read the documentation before you use them.

Use Tailwind classes for styles. Use a `<style>` block only when the classes are not sufficient.

### Server-only code

**CAUTION: Put code that uses secrets or a database only in server-only files. The browser can get
the code in all other files.**

These files are server-only:

- A file that has `server` as a segment of its name, for example `secrets.server.ts`
- A file in a `server` folder, for example `src/lib/server/database.ts`

A `server` folder in `src/routes` or `static` is not server-only.

## Tests

Use the first test type in this table that can find the error:

| File name          | Environment                  | Use                                               |
| ------------------ | ---------------------------- | ------------------------------------------------- |
| `*.test.ts`        | Node                         | Logic, server code, and HTML from the server      |
| `*.svelte.test.ts` | Chromium                     | Components and tests that contain runes           |
| `tests/*.e2e.ts`   | Production build in Chromium | Routes, forms, hydration, and full user workflows |

Put each Vitest test adjacent to the code that it examines. Vitest shows an error for a test that
has no assertions.

### Forms that use remote functions

A page can show a form before its JavaScript starts. When the JavaScript starts, SvelteKit removes
the text that is in the fields of a remote form. Thus, an end-to-end test can fail at random. To
prevent this, wait for the JavaScript before you fill the form:

```ts
await page.goto('/feedback', { waitUntil: 'networkidle' });
```

This can also occur for a user who has a slow connection.

## Lint rules

The `anti-slop` rules are in `tools/oxlint/anti-slop`. That code comes from a different project. Do
not change it.

These rules reject code that does not keep type information. When a rule shows an error, correct the
cause of the error:

- For `unknown` types and `typeof` checks, validate the data where it goes into the application. Use
  a Standard Schema library, for example Valibot. Then, use the validated type in all other code.
- To find if the code is in a browser, use `browser` from `$app/env`. Do not use `typeof window`
  or `typeof localStorage`.
- For `as` assertions, remove the assertion. If the assertion is necessary, write a `// SAFETY:`
  comment above it. The comment must show that the assertion is correct.
- For `vi.mock` and other module mocks, give the dependency to the function as a parameter. As an
  alternative, write an end-to-end test.

Do not disable a rule or a test to remove an error. Do not make the options in `tsconfig.json` less
strict. If a rule is incorrect for this project, tell the user. The user makes the decision.

Use `bun run lint`, not the `oxlint` command. The script sets a variable that lets Oxlint load the
Svelte type mapper. Without this variable, Oxlint shows the error `Invalid tsconfig`.

## Agent skills

**CAUTION: Get approval from the user before you install or update a skill. Some public skills
contain malware.**

1. Tell the user the name of the source repository.
2. After the installation, show the full diff to the user.
3. Do not commit the diff before the user gives approval.
