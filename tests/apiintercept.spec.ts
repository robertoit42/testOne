import { test, expect } from '../fixture';

test('interceptar articulos y modificar titulo', { tag: '@regression' }, async ({ page }) => {
  await page.route('**/api/articles*', async route => {
    const response = await route.fetch({
    headers: { ...route.request().headers(), 'accept-encoding': 'identity' },
    });    
    const body = await response.json();
    body.articles[0].title = 'Titulo modificado por Roberto';
    await route.fulfill({ response, json: body });
    });

  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Titulo modificado por Roberto' })).toBeVisible();
 
});

test('esperar respuesta de articulos con waitForResponse', { tag: '@regression' }, async ({ page }) => {
  const [response] = await Promise.all([
    page.waitForResponse(resp => resp.url().includes('/api/articles') && resp.request().method() === 'GET'),
    page.goto('/'),
  ]);

  expect(response.ok()).toBeTruthy();
  await expect(page.getByRole('heading', { name: 'Discover Bondar Academy: Your Gateway to Efficient Learning' })).toBeVisible();
});
