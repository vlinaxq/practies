const intFormat = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 });
const decimalFormat = new Intl.NumberFormat('ru-RU', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const totalFormat = new Intl.NumberFormat('ru-RU', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const hasDiscount = (product) =>
  product.discont_price != null && product.discont_price < product.price;

export const getActualPrice = (product) =>
  hasDiscount(product) ? product.discont_price : product.price;

export const getDiscountPercent = (product) =>
  hasDiscount(product) ? Math.round((1 - product.discont_price / product.price) * 100) : 0;

// Целые цены без копеек ($199), дробные — с двумя знаками ($21,50)
export const formatPrice = (value) =>
  Number.isInteger(value) ? `$${intFormat.format(value)}` : `$${decimalFormat.format(value)}`;
export const formatTotal = (value) => `$${totalFormat.format(value)}`;
