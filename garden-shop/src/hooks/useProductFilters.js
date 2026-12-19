import { useMemo, useState } from 'react';
import { getActualPrice, hasDiscount } from '../utils/price';

const initialFilters = {
  priceFrom: '',
  priceTo: '',
  onlyDiscounted: false,
  sort: 'default',
};

export function useProductFilters(products) {
  const [filters, setFilters] = useState(initialFilters);

  const setFilter = (name, value) =>
    setFilters((prev) => ({ ...prev, [name]: value }));

  const filteredProducts = useMemo(() => {
    const from = filters.priceFrom === '' ? null : Number(filters.priceFrom);
    const to = filters.priceTo === '' ? null : Number(filters.priceTo);

    const result = products.filter((product) => {
      const price = getActualPrice(product);
      if (from !== null && price < from) return false;
      if (to !== null && price > to) return false;
      if (filters.onlyDiscounted && !hasDiscount(product)) return false;
      return true;
    });

    switch (filters.sort) {
      case 'newest':
        return [...result].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt) || b.id - a.id,
        );
      case 'price-asc':
        return [...result].sort((a, b) => getActualPrice(a) - getActualPrice(b));
      case 'price-desc':
        return [...result].sort((a, b) => getActualPrice(b) - getActualPrice(a));
      default:
        return result;
    }
  }, [products, filters]);

  return { filters, setFilter, filteredProducts };
}
