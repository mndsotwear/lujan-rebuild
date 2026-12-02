// Persian digits and separators: 4800000 -> "۴٬۸۰۰٬۰۰۰"
const persianNumber = new Intl.NumberFormat("fa-IR");

export function formatNumber(value: number): string {
  return persianNumber.format(value);
}

// Prices are stored as integer Toman in the database.
export function formatPrice(amountInToman: number): string {
  return `${formatNumber(amountInToman)} تومان`;
}
