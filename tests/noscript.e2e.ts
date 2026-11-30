import { test, expect } from 'e2e';

test('a link found by its name has that name', async ({ app, screen }) => {
  await app.open('/');
  const link = screen.getByRole('link', { name: 'Running shoe', exact: true });
  await expect(link).toHaveCount(1);
  await expect(link).toHaveAccessibleName('Running shoe');
});

test('a button found by its name has that name', async ({ app, screen }) => {
  await app.open('/');
  const button = screen.getByRole('button', { name: 'Buy', exact: true });
  await expect(button).toHaveCount(1);
  await expect(button).toHaveAccessibleName('Buy');
});

test('getByLabel finds the input by its visible label', async ({ app, screen }) => {
  await app.open('/');
  await expect(screen.getByLabel('Search', { exact: true })).toHaveCount(1);
});
