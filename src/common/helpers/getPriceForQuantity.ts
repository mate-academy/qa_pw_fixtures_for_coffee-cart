export function unitPriceFormatStr(
  unitPrice: number,
  unitsNumber: number,
): string {
  return `${unitPrice.toFixed(2)} x ${unitsNumber}`;
}

export function priceFormatStr(unitPrice: number): string {
  return `$${unitPrice.toFixed(2)}`;
}

export function totalPriceFormatStr(
  unitsNumber: number,
  unitPrice: number,
): string {
  return `Total: ${priceFormatStr(unitsNumber * unitPrice)}`;
}
