import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { getImageUrl } from '../../api';
import { changeQuantity, removeFromCart } from '../../store/slices/cartSlice';
import { formatPrice, getActualPrice, hasDiscount } from '../../utils/price';
import QuantityCounter from '../QuantityCounter';
import closeIcon from '../../assets/icons/close.svg';
import styles from './styles.module.css';

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <article className={styles.item}>
      <Link to={`/products/${item.id}`} className={styles.imageLink}>
        <img src={getImageUrl(item.image)} alt={item.title} className={styles.image} />
      </Link>

      <div className={styles.info}>
        <Link to={`/products/${item.id}`} className={styles.title}>
          {item.title}
        </Link>
        <QuantityCounter
          size="sm"
          value={item.quantity}
          onChange={(quantity) => dispatch(changeQuantity({ id: item.id, quantity }))}
        />
      </div>

      <p className={styles.prices}>
        <span className={styles.price}>{formatPrice(getActualPrice(item) * item.quantity)}</span>
        {hasDiscount(item) && (
          <span className={styles.oldPrice}>{formatPrice(item.price * item.quantity)}</span>
        )}
      </p>

      <button
        type="button"
        className={styles.remove}
        onClick={() => dispatch(removeFromCart(item.id))}
        aria-label={`Удалить из корзины: ${item.title}`}
      >
        <img src={closeIcon} alt="" width="16" height="16" />
      </button>
    </article>
  );
}
