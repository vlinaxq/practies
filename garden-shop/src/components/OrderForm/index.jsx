import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCartCount,
  selectCartTotal,
  selectOrderError,
  selectOrderStatus,
  sendOrder,
} from '../../store/slices/cartSlice';
import { emailRules, nameRules, phoneRules } from '../../utils/validation';
import { formatTotal } from '../../utils/price';
import { pluralize } from '../../utils/plural';
import FormInput from '../FormInput';
import Button from '../Button';
import styles from './styles.module.css';

export default function OrderForm() {
  const dispatch = useDispatch();
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const status = useSelector(selectOrderStatus);
  const orderError = useSelector(selectOrderError);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { name: '', phone: '', email: '' } });

  const onSubmit = (contact) => dispatch(sendOrder({ contact }));

  const isPlaced = status === 'succeeded';
  const isLoading = status === 'loading';

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className={styles.title}>Детали заказа</h2>

      <p className={styles.count}>
        {count} {pluralize(count, ['товар', 'товара', 'товаров'])}
      </p>
      <div className={styles.total}>
        <span className={styles.totalLabel}>Итого</span>
        <span className={styles.totalValue}>{formatTotal(total)}</span>
      </div>

      <div className={styles.fields}>
        <FormInput placeholder="Имя" autoComplete="name" error={errors.name?.message} {...register('name', nameRules)} />
        <FormInput
          type="tel"
          placeholder="Номер телефона"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register('phone', phoneRules)}
        />
        <FormInput
          type="email"
          placeholder="Email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email', emailRules)}
        />
      </div>

      {isPlaced ? (
        <Button variant="outline" size="lg" disabled>
          Заказ оформлен
        </Button>
      ) : (
        <Button size="lg" type="submit" disabled={isLoading}>
          {isLoading ? 'Отправка...' : 'Заказать'}
        </Button>
      )}

      {status === 'failed' && (
        <p className={styles.error} role="alert">
          {orderError}. Попробуйте ещё раз.
        </p>
      )}
    </form>
  );
}
