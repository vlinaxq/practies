import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, selectProducts, selectProductsStatus } from '../../store/slices/productsSlice';
import { hasDiscount } from '../../utils/price';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import ProductCatalog from '../../components/ProductCatalog';
import DataBoundary from '../../components/DataBoundary';

export default function SalesPage() {
  useDocumentTitle('Товары со скидкой');
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const status = useSelector(selectProductsStatus);
  const saleProducts = useMemo(() => products.filter(hasDiscount), [products]);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="container page-section">
      <h1 className="page-title">Товары со скидкой</h1>
      <DataBoundary status={status} onRetry={() => dispatch(fetchProducts())}>
        <ProductCatalog products={saleProducts} showDiscountFilter={false} />
      </DataBoundary>
    </div>
  );
}
