import { useCallback, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  finishOrder,
  selectCartItems,
  selectOrderStatus,
} from '../../store/slices/cartSlice';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import SectionHeader from '../../components/SectionHeader';
import CartItem from '../../components/CartItem';
import OrderForm from '../../components/OrderForm';
import Modal from '../../components/Modal';
import Button from '../../components/Button';
import styles from './styles.module.css';

export default function CartPage() {
  useDocumentTitle('Корзина');
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const orderStatus = useSelector(selectOrderStatus);
  const isOrderPlaced = orderStatus === 'succeeded';

  // Если пользователь ушёл со страницы после оформления заказа — очищаем корзину
  const isOrderPlacedRef = useRef(isOrderPlaced);
  isOrderPlacedRef.current = isOrderPlaced;
  useEffect(
    () => () => {
      if (isOrderPlacedRef.current) dispatch(finishOrder());
    },
    [dispatch],
  );

  const handleCloseModal = useCallback(() => dispatch(finishOrder()), [dispatch]);

  return (
    <div className="container page-section">
      <SectionHeader title="Корзина" linkText="Назад в магазин" linkTo="/products" />

      {items.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyText}>В вашей корзине пока нет товаров.</p>
          <Button to="/products" size="sm" className={styles.emptyButton}>
            Продолжить покупки
          </Button>
        </div>
      ) : (
        <div className={styles.layout}>
          <div className={styles.items}>
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          <OrderForm />
        </div>
      )}

      {isOrderPlaced && (
        <Modal title="Поздравляем!" onClose={handleCloseModal}>
          <p>Ваш заказ успешно оформлен на сайте.</p>
          <p>Менеджер свяжется с вами в ближайшее время для подтверждения заказа.</p>
        </Modal>
      )}
    </div>
  );
}
