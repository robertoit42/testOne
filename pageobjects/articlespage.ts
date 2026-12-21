import {Locator, Page}  from '@playwright/test'

export class articlesPage {
    readonly page:Page
    readonly article:Locator
    
    constructor(page:Page){
        this.page = page
        this.article = page.getByRole('link', {name:'Home'})   
    }

    async open() {
    await this.page.goto('/');
    }

    async selecArticle() {
    await this.article.first().click()
}

author(authorName: string): Locator {
  return this.page.getByText(authorName);
}

title(titleText: string): Locator {
  return this.page.getByText(titleText);
}

}