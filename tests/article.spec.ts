import { test, expect } from '../fixture';
import { articleTestData } from '../testdata/testdata';

test.beforeEach(async ({articlePage }) => {
  await articlePage.open();
  await articlePage.selectArticle();
  await expect(articlePage.homeLink).toBeVisible();
});

test('validar artículo de Roberto1',{tag: '@smoke'}, async ({ articlePage }) => {
  await expect(articlePage.author(articleTestData.robertoArticle.title, articleTestData.robertoArticle.author)).toBeVisible();
  await expect(articlePage.title(articleTestData.robertoArticle.title)).toBeVisible();
});

test('validar artículo de Artem Bondar',{tag: '@smoke'}, async ({  articlePage }) => {
  await expect(articlePage.author(articleTestData.bondarArticle.title, articleTestData.bondarArticle.author)).toBeVisible();
  await expect(articlePage.title(articleTestData.bondarArticle.title)).toBeVisible();
});   

test('validar etiquetas de artem Bondar',{tag: '@regression'}, async({ articlePage}) => {  
  for (const tag of articleTestData.bondarArticle.tags) {
    await expect(articlePage.tag(articleTestData.bondarArticle.title,tag)).toBeVisible()
  }
})    


test('validar descripciones', {tag: '@regression'}, async ({ articlePage }) => {
  const articles = [articleTestData.robertoArticle, articleTestData.bondarArticle];
  for (const article of articles) {
    await expect(articlePage.description(article.title, article.description)).toBeVisible();
  }
})

test('validar autores', {tag: '@regression'}, async ({ articlePage }) => {
  const articles = [articleTestData.robertoArticle, articleTestData.bondarArticle];
  for (const article of articles) {
    await expect(articlePage.author(article.title, article.author)).toBeVisible();
  }
})