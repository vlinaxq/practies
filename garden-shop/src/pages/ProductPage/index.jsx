import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getImageUrl } from '../../api';
import { fetchProductById, selectCurrentProduct } from '../../store/slices/productsSlice';
import { addToCart, selectIsInCart } from '../../store/slices/cartSlice';
import { formatPrice, getActualPrice, getDiscountPercent, hasDiscount } from '../../utils/price';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import Button from '../../components/Button';
import QuantityCounter from '../../components/QuantityCounter';
import DataBoundary from '../../components/DataBoundary';
import NotFoundPage from '../NotFoundPage';
import styles from './styles.module.css';

function ProductDetails({ product }) {
  const dispatch = useDispatch();
  const isInCart = useSelector(selectIsInCart(product.id));
  const [quantity, setQuantity] = useState(1);
  const discount = getDiscountPercent(product);

  return (
    <div className={styles.layout}>
      <div className={styles.imageWrap}>
        <img src={getImageUrl(product.image)} alt={product.title} className={styles.image} />
      </div>

      <div className={styles.info}>
        <h1 className={styles.title}>{product.title}</h1>

        <p className={styles.prices}>
          <span className={styles.price}>{formatPrice(getActualPrice(product))}</span>
          {hasDiscount(product) && <span className={styles.oldPrice}>{formatPrice(product.price)}</span>}
          {discount > 0 && <span className={styles.badge}>-{discount}%</span>}
        </p>

        <div className={styles.actions}>
          {isInCart ? (
            <Button variant="outline" to="/cart" className={styles.addButton}>
              Добавлено
            </Button>
          ) : (
            <>
              <QuantityCounter value={quantity} onChange={setQuantity} />
              <Button
                className={styles.addButton}
                onClick={() => dispatch(addToCart({ product, quantity }))}
              >
                В корзину
              </Button>
            </>
          )}
        </div>

        <div className={styles.description}>
          <h2 className={styles.descriptionTitle}>Описание</h2>
          <p className={styles.descriptionText}>{product.description}</p>
        </div>
      </div>
    </div>
  );
}

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const current = useSelector(selectCurrentProduct);
  const isCurrent = current.id === id;

  useDocumentTitle(isCurrent ? current.item?.title : '');

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  if (isCurrent && current.notFound) {
    return <NotFoundPage />;
  }

  return (
    <div className="container page-section">
      <DataBoundary
        status={isCurrent ? current.status : 'loading'}
        error={current.error}
        onRetry={() => dispatch(fetchProductById(id))}
      >
        <ProductDetails key={id} product={current.item} />
      </DataBoundary>
    </div>
  );
}
