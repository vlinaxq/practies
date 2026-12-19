import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchCategories,
  selectCategories,
  selectCategoriesStatus,
} from '../../store/slices/categoriesSlice';
import { fetchProducts, selectProducts, selectProductsStatus } from '../../store/slices/productsSlice';
import { hasDiscount } from '../../utils/price';
import { shuffle } from '../../utils/shuffle';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import HeroBanner from '../../components/HeroBanner';
import SectionHeader from '../../components/SectionHeader';
import CategoryList from '../../components/CategoryList';
import DiscountBanner from '../../components/DiscountBanner';
import ProductList from '../../components/ProductList';
import DataBoundary from '../../components/DataBoundary';
import styles from './styles.module.css';

export default function HomePage() {
  useDocumentTitle('');
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);
  const categoriesStatus = useSelector(selectCategoriesStatus);
  const products = useSelector(selectProducts);
  const productsStatus = useSelector(selectProductsStatus);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts());
  }, [dispatch]);

  // На главной показываем 4 случайных товара со скидкой
  const saleProducts = useMemo(
    () => shuffle(products.filter(hasDiscount)).slice(0, 4),
    [products],
  );

  return (
    <>
      <HeroBanner />

      <div className="container">
        <section className={styles.section}>
          <SectionHeader title="Категории" linkText="Все категории" linkTo="/categories" />
          <DataBoundary
            status={categoriesStatus}
            onRetry={() => dispatch(fetchCategories())}
          >
            <CategoryList categories={categories.slice(0, 4)} columns={4} />
          </DataBoundary>
        </section>

        <section className={styles.section}>
          <DiscountBanner />
        </section>

        <section className={styles.section}>
          <SectionHeader title="Акции" linkText="Все акции" linkTo="/sales" />
          <DataBoundary status={productsStatus} onRetry={() => dispatch(fetchProducts())}>
            <ProductList products={saleProducts} />
          </DataBoundary>
        </section>
      </div>
    </>
  );
}
