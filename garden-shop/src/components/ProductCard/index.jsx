import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getImageUrl } from '../../api';
import { addToCart, selectIsInCart } from '../../store/slices/cartSlice';
import { formatPrice, getActualPrice, getDiscountPercent, hasDiscount } from '../../utils/price';
import Button from '../Button';
import styles from './styles.module.css';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const isInCart = useSelector(selectIsInCart(product.id));
  const discount = getDiscountPercent(product);

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Link to={`/products/${product.id}`} className={styles.imageLink} aria-label={product.title}>
          <img src={getImageUrl(product.image)} alt={product.title} className={styles.image} loading="lazy" />
        </Link>

        {discount > 0 && <span className={styles.badge}>-{discount}%</span>}

        <div className={`${styles.action} ${isInCart ? styles.actionVisible : ''}`}>
          {isInCart ? (
            <Button variant="outline" to="/cart" className={styles.button}>
              Добавлено
            </Button>
          ) : (
            <Button className={styles.button} onClick={() => dispatch(addToCart({ product }))}>
              В корзину
            </Button>
          )}
        </div>
      </div>

      <Link to={`/products/${product.id}`} className={styles.info}>
        <h3 className={styles.title} title={product.title}>
          {product.title}
        </h3>
        <p className={styles.prices}>
          <span className={styles.price}>{formatPrice(getActualPrice(product))}</span>
          {hasDiscount(product) && <span className={styles.oldPrice}>{formatPrice(product.price)}</span>}
        </p>
      </Link>
    </article>
  );
}
