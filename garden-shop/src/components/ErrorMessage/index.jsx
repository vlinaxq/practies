import Button from '../Button';
import styles from './styles.module.css';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className={styles.wrapper} role="alert">
      <p className={styles.title}>Не удалось загрузить данные</p>
      {message && <p className={styles.text}>{message}</p>}
      <p className={styles.text}>Проверьте, что сервер запущен, и попробуйте ещё раз.</p>
      {onRetry && (
        <Button size="sm" onClick={onRetry}>
          Повторить
        </Button>
      )}
    </div>
  );
}
