import { test } from '../fixtures/fixtures';
import { COFFEE_PRICES } from '../../src/constants';
import {
  priceFormatStr,
  totalPriceFormatStr,
} from '../../src/common/helpers/getPriceForQuantity';

test('Assert cart updated correctly after clicking plus for drinks', async ({
  menuPage,
  cartPage,
}) => {
  const twoEspressoPrice = COFFEE_PRICES.espresso * 2;
  const twoCappuccinoPrice = COFFEE_PRICES.cappuccino * 2;
  const espressoAndCappuccinoPrice =
    COFFEE_PRICES.espresso + COFFEE_PRICES.cappuccino;

  await menuPage.open();
  await menuPage.clickCappucinoCup();
  await menuPage.clickEspressoCup();

  await menuPage.clickCartLink();
  await cartPage.waitForLoading();

  await cartPage.assertEspressoTotalCostContainsCorrectText(
    priceFormatStr(COFFEE_PRICES.espresso),
  );

  await cartPage.clickAddOneEspressoButton();

  await cartPage.assertEspressoTotalCostContainsCorrectText(
    priceFormatStr(twoEspressoPrice),
  );
  await cartPage.assertCappuccinoTotalCostContainsCorrectText(
    priceFormatStr(COFFEE_PRICES.cappuccino),
  );

  await cartPage.clickAddOneCappuccinoButton();

  await cartPage.assertCappuccinoTotalCostContainsCorrectText(
    priceFormatStr(twoCappuccinoPrice),
  );
  await cartPage.assertEspressoTotalCostContainsCorrectText(
    priceFormatStr(twoEspressoPrice),
  );

  await cartPage.assertTotalCheckoutContainsValue(
    totalPriceFormatStr(2, espressoAndCappuccinoPrice),
  );
});
