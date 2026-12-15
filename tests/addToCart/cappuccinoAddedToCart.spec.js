import { test } from '../../tests/fixtures/fixtures';
import { unitPriceFormatStr } from '../../src/common/helpers/getPriceForQuantity';
import { priceFormatStr } from '../../src/common/helpers/getPriceForQuantity';
import { PRICES } from '../../src/constants';

test('Check Cappuccino correctly added to the Cart', async ({
  menuPage,
  cartPage,
}) => {
  await menuPage.open();
  await menuPage.clickCappucinoCup();

  await menuPage.clickCartLink();
  await cartPage.waitForLoading();

  await cartPage.assertCappuccinoNameIsContainsCorrectText();
  await cartPage.assertCappuccinoUnitContainsCorrectText(
    unitPriceFormatStr(PRICES.cappucino, 1),
  );
  await cartPage.assertCappuccinoTotalCostContainsCorrectText(
    priceFormatStr(PRICES.cappucino),
  );
});
