import { test, expect } from '../fixture';

test('validar articulos por API', { tag: '@regression' }, async ({ request }) => {
  const response = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0');
  expect(response.ok()).toBeTruthy();

  const body = await response.json();
  expect(body.articles.length).toBeGreaterThan(0);
  expect(body.articles[0].title).toBe('Discover Bondar Academy: Your Gateway to Efficient Learning');
}); 