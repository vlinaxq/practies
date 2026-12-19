import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, selectProducts, selectProductsStatus } from '../../store/slices/productsSlice';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import ProductCatalog from '../../components/ProductCatalog';
import DataBoundary from '../../components/DataBoundary';

export default function AllProductsPage() {
  useDocumentTitle('Все товары');
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const status = useSelector(selectProductsStatus);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="container page-section">
      <h1 className="page-title">Все товары</h1>
      <DataBoundary status={status} onRetry={() => dispatch(fetchProducts())}>
        <ProductCatalog products={products} />
      </DataBoundary>
    </div>
  );
}
