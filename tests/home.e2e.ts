import { expect, test } from '@playwright/test';

test('home page renders with Tailwind styles applied', async ({ page }) => {
  await page.goto('/');

  const heading = page.getByRole('heading', { level: 1 });
  await expect(heading).toHaveText('This is a starter kit for SvelteKit!');
  await expect(heading).toHaveCSS('font-weight', '700');
});

test('home page loads without console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/', { waitUntil: 'networkidle' });

  expect(errors).toEqual([]);
});

test('unknown routes return a 404', async ({ page }) => {
  const response = await page.goto('/does-not-exist');

  expect(response?.status()).toBe(404);
});
