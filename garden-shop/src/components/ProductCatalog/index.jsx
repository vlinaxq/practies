import ProductFilters from '../ProductFilters';
import ProductList from '../ProductList';
import { useProductFilters } from '../../hooks/useProductFilters';

// Фильтры + список товаров. Используется на страницах каталога, акций и категории.
export default function ProductCatalog({ products, showDiscountFilter = true }) {
  const { filters, setFilter, filteredProducts } = useProductFilters(products);

  return (
    <>
      <ProductFilters filters={filters} onChange={setFilter} showDiscountFilter={showDiscountFilter} />
      <ProductList products={filteredProducts} emptyText="По заданным условиям товаров не найдено" />
    </>
  );
}
