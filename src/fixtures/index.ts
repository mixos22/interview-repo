import { test as base } from '@playwright/test';
import { MainPage } from '@pages/MainPage';

type Pages = {
  playwrightPage: MainPage;
};

export const test = base.extend<Pages>({
  playwrightPage: async ({ page }, use) => {
    const examplePage = new MainPage(page);
    await use(examplePage);
  },
});
