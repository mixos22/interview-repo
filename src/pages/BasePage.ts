import { Page } from '@playwright/test';
import { buildUrl } from '@helpers/urlBuilder';
import { PageName } from '@data/const';
import { step } from 'allure-js-commons';

export abstract class BasePage {
  private readonly pageName: PageName;
  protected readonly page: Page;
  protected readonly url: string;

  constructor(page: Page, pageName: PageName) {
    this.page = page;
    this.pageName = pageName;
    this.url = buildUrl(pageName);
  }

  async pressEnter(): Promise<void> {
    await step('Pressing "ENTER" button', async () => {
      await this.page.keyboard.press('Enter');
    });
  }

  async goto(): Promise<void> {
    await step(`Going to ${this.url}`, async () => {
      await this.page.goto(this.url);
    });
  }

  async gotoPage(page: PageName): Promise<void> {
    await step(`Going to "${page}" page`, async () => {
      const url = buildUrl(page);
      await this.page.goto(url);
    });
  }

  protected async getTitle(): Promise<string> {
    return this.page.title();
  }

  protected async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }
}
