import { Locator, Page } from '@playwright/test'

export class ArticlesPage {
  readonly page: Page
  readonly homeLink: Locator

  constructor(page: Page) {
    this.page = page
    this.homeLink = page.getByRole('link', { name: 'Home', exact: true})
  }

  async open() {
    await this.page.goto('/')
  }

  async selectArticle() { 
    await this.homeLink.click()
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

  tag (title: string, tagName: string): Locator {
    return this.articleCard(title).getByText(tagName, {exact: true})
  }

  description(title: string, descriptionText: string): Locator {
  return this.articleCard(title).getByText(descriptionText)

}


}
