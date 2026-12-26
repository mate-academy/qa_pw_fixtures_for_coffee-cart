//$10.00
export const priceFormatStr = (unitPrice: number): string => {
  return `$${unitPrice.toFixed(2)}`;
};
//10.00 x 1
export const unitPriceFormatStr = (
  unitPrice: number,
  unitsNumber: number,
): string => {
  return `${unitPrice.toFixed(2)} x ${unitsNumber}`;
};
//Total: $10.00
export const totalPriceFormatStr = (unitsNumber: number): string => {
  return `Total: ${priceFormatStr(unitsNumber)}`;
};
