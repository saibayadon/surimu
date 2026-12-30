import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';

import Page from './+page.svelte';

describe('home page', () => {
  it('renders the heading', async () => {
    const screen = await render(Page);

    await expect
      .element(screen.getByRole('heading', { level: 1 }))
      .toHaveTextContent('This is a starter kit for SvelteKit!');
  });
});
