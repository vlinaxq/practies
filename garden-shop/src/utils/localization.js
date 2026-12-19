import { categoryTitles, productTexts } from '../data/ruCatalog';

// Бэкенд отдаёт названия и описания на английском, а менять его нельзя,
// поэтому тексты каталога переводятся на стороне клиента.
export const localizeCategory = (category) => ({
  ...category,
  title: categoryTitles[category.id] ?? category.title,
});

export const localizeProduct = (product) => {
  const texts = productTexts[product.id];
  return texts
    ? { ...product, title: texts.title, description: texts.description }
    : product;
};

export const localizeProducts = (products) => products.map(localizeProduct);
