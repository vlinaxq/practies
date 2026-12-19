import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { selectSaleStatus, sendSaleRequest } from '../../store/slices/saleSlice';
import { emailRules, nameRules, phoneRules } from '../../utils/validation';
import FormInput from '../FormInput';
import Button from '../Button';
import bannerImage from '../../assets/images/discount-banner.svg';
import styles from './styles.module.css';

export default function DiscountBanner() {
  const dispatch = useDispatch();
  const status = useSelector(selectSaleStatus);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: { name: '', phone: '', email: '' } });

  const onSubmit = async (data) => {
    const result = await dispatch(sendSaleRequest(data));
    if (sendSaleRequest.fulfilled.match(result)) reset();
  };

  const isSent = status === 'succeeded';
  const isLoading = status === 'loading';

  return (
    <section className={styles.banner} aria-labelledby="discount-title">
      <h2 id="discount-title" className={styles.title}>
        5% скидка на первый заказ
      </h2>

      <div className={styles.content}>
        <img src={bannerImage} alt="" className={styles.image} />

        <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
          <FormInput
            variant="banner"
            placeholder="Имя"
            autoComplete="name"
            error={errors.name?.message}
            {...register('name', nameRules)}
          />
          <FormInput
            variant="banner"
            type="tel"
            placeholder="Номер телефона"
            autoComplete="tel"
            error={errors.phone?.message}
            {...register('phone', phoneRules)}
          />
          <FormInput
            variant="banner"
            type="email"
            placeholder="Email"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email', emailRules)}
          />

          {isSent ? (
            <Button variant="submitted" disabled className={styles.submit}>
              Заявка отправлена
            </Button>
          ) : (
            <Button variant="white" type="submit" disabled={isLoading} className={styles.submit}>
              {isLoading ? 'Отправка...' : 'Получить скидку'}
            </Button>
          )}

          {status === 'failed' && (
            <p className={styles.error} role="alert">
              Не удалось отправить заявку. Попробуйте ещё раз.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
