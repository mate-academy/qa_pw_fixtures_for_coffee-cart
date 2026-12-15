import { test } from '../../tests/fixtures/fixtures';
import { priceFormatStr } from '../../src/common/helpers/getPriceForQuantity';
import { totalPriceFormatStr } from '../../src/common/helpers/getPriceForQuantity';
import { PRICES } from '../../src/constants';

test('Assert cart updated correctly after clicking plus for drinks', async ({
  menuPage,
  cartPage,
}) => {
  await menuPage.open();
  await menuPage.clickCappucinoCup();
  await menuPage.clickEspressoCup();

  await menuPage.clickCartLink();
  await cartPage.waitForLoading();

  await cartPage.assertEspressoTotalCostContainsCorrectText(
    priceFormatStr(PRICES.espresso),
  );

  await cartPage.clickAddOneEspressoButton();

  await cartPage.assertEspressoTotalCostContainsCorrectText(
    priceFormatStr(PRICES.espresso * 2),
  );
  await cartPage.assertCappuccinoTotalCostContainsCorrectText(
    priceFormatStr(PRICES.cappucino),
  );

  await cartPage.clickAddOneCappuccinoButton();

  await cartPage.assertCappuccinoTotalCostContainsCorrectText(
    priceFormatStr(PRICES.cappucino * 2),
  );
  await cartPage.assertEspressoTotalCostContainsCorrectText(
    priceFormatStr(PRICES.espresso * 2),
  );

  await cartPage.assertTotalCheckoutContainsValue(
    totalPriceFormatStr((PRICES.espresso + PRICES.cappucino) * 2),
  );
});
