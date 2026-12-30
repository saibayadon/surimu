import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';

import Page from './+page.svelte';

describe('home page on the server', () => {
  it('renders the heading and title into the HTML', async () => {
    const { body, head } = await render(Page);

    expect(body).toContain('This is a starter kit for SvelteKit!');
    expect(head).toContain('<title>surimu</title>');
  });
});
