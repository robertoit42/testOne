import { test as base } from '@playwright/test'
import { ArticlesPage } from './pageobjects/articlespage'


type MyFixture = {
  articlePage: ArticlesPage;
};

export const test = base.extend<MyFixture>({
  articlePage: async ({ page }, use) => {
    await use(new ArticlesPage(page));

    },
})

export { expect } from '@playwright/test'