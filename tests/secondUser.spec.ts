import {test, expect} from '../fixture'


test.use({storageState: 'playwright/.auth/user2.json'})

test('validar sesion segundo usuario', { tag: '@regression' }, async ({ page}) => {
await page.goto('/');
await expect(page.getByRole('link', { name: 'New Article' })).toBeVisible();
});

