import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategoryProducts, selectCurrentCategory } from '../../store/slices/categoriesSlice';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import ProductCatalog from '../../components/ProductCatalog';
import DataBoundary from '../../components/DataBoundary';
import NotFoundPage from '../NotFoundPage';

export default function CategoryProductsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const current = useSelector(selectCurrentCategory);
  const isCurrent = current.id === id;

  useDocumentTitle(isCurrent ? current.category?.title : '');

  useEffect(() => {
    dispatch(fetchCategoryProducts(id));
  }, [dispatch, id]);

  if (isCurrent && current.notFound) {
    return <NotFoundPage />;
  }

  return (
    <div className="container page-section">
      <DataBoundary
        status={isCurrent ? current.status : 'loading'}
        error={current.error}
        onRetry={() => dispatch(fetchCategoryProducts(id))}
      >
        <h1 className="page-title">{current.category?.title}</h1>
        <ProductCatalog key={id} products={current.items} />
      </DataBoundary>
    </div>
  );
}
