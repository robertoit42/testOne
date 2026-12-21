import { test as base } from '@playwright/test'
import { articlesPage } from './pageobjects/articlespage'


type MyFixture = {
  articlepage: articlesPage;
};

export const test = base.extend<MyFixture>({
  articlepage: async ({ page }, use) => {
    await use(new articlesPage(page));

    },
})

export { expect } from '@playwright/test'