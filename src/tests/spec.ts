import { test } from '@fixtures/index';
import { feature, story, severity } from 'allure-js-commons';

test.describe('Search bar tests', () => {
  test('should check search input works', async ({ playwrightPage }) => {
    await feature('Playwright docs');
    await story('Search bar');
    await severity('critical');

    await playwrightPage.goto();
    await playwrightPage.clickOnSearchBar();
    await playwrightPage.fillSearchBarWith('playwright');
    await playwrightPage.pressEnter();
  });
});
