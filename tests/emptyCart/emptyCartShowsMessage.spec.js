import { test } from '../fixtures/fixtures.ts';


test('Assert empty cart shows correct message', async ({ cartPage }) => {
  
  await cartPage.open();
  await cartPage.assertNoCoffeeMessageIsVisible();
});
