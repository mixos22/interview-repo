import { Page, Locator } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { step } from 'allure-js-commons';

export class MainPage extends BasePage {
  readonly searchButton: Locator;
  readonly searchIput: Locator;

  constructor(page: Page) {
    super(page, 'home');
    this.searchButton = page.locator('//span[text()="Search"]');
    this.searchIput = page.locator('//input[@type="search"]');
  }

  async fillSearchBarWith(term: string): Promise<void> {
    await step(`Filling search bar with "${term}" text`, async () => {
      await this.searchIput.fill(term);
    });
  }

  async clickOnSearchBar(): Promise<void> {
    await step('Clicking on seach bar', async () => {
      await this.searchButton.click();
    });
  }
}
