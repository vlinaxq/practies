import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchCategories,
  selectCategories,
  selectCategoriesStatus,
} from '../../store/slices/categoriesSlice';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import CategoryList from '../../components/CategoryList';
import DataBoundary from '../../components/DataBoundary';

export default function CategoriesPage() {
  useDocumentTitle('Категории');
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);
  const status = useSelector(selectCategoriesStatus);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <div className="container page-section">
      <h1 className="page-title" style={{ marginBottom: 40 }}>
        Категории
      </h1>
      <DataBoundary status={status} onRetry={() => dispatch(fetchCategories())}>
        <CategoryList categories={categories} columns={5} />
      </DataBoundary>
    </div>
  );
}
