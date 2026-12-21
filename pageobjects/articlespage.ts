import { Locator, Page } from '@playwright/test'

export class articlesPage {
  readonly page: Page
  readonly article: Locator

  constructor(page: Page) {
    this.page = page
    this.article = page.getByRole('link', { name: 'Home' })
  }

  async open() {
    await this.page.goto('/')
  }

  async selecArticle() {
    await this.article.first().click()
  }

  articleCard(title: string): Locator {
    return this.page.locator('app-article-preview').filter({ hasText: title })
  }

  author(title: string, authorName: string): Locator {
    return this.articleCard(title).getByRole('link', { name: authorName })
  }

  title(titleText: string): Locator {
    return this.page.getByRole('heading', { name: titleText })
  }
}