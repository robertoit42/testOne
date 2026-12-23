import { test, expect } from '../fixture';
import { articleTestData } from '../testdata/testdata';

test.beforeEach(async ({ articlepage }) => {
  await articlepage.open();
  await articlepage.selectArticle();
  await expect(articlepage.homeLink).toBeVisible();
});

test('validar artículo de Roberto1', async ({ articlepage }) => {
  await expect(articlepage.author(articleTestData.robertoArticle.title, articleTestData.robertoArticle.author)).toBeVisible();
  await expect(articlepage.title(articleTestData.robertoArticle.title)).toBeVisible();
});

test('validar artículo de Artem Bondar', async ({ articlepage }) => {
  await expect(articlepage.author(articleTestData.bondarArticle.title, articleTestData.bondarArticle.author)).toBeVisible();
  await expect(articlepage.title(articleTestData.bondarArticle.title)).toBeVisible();
});   

test('validar etiquetas de artem Bondar', async({articlepage}) => {
  for (const tag of articleTestData.bondarArticle.tags) {
    await expect(articlepage.tag(articleTestData.bondarArticle.title,tag)).toBeVisible()
  }
})    


test('validar descripciones', async ({ articlepage }) => {
  const articles = [articleTestData.robertoArticle, articleTestData.bondarArticle];
  for (const article of articles) {
    await expect(articlepage.description(article.title, article.description)).toBeVisible();
  }
});