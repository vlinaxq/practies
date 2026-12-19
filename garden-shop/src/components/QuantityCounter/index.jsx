import minusIcon from '../../assets/icons/minus.svg';
import plusIcon from '../../assets/icons/plus.svg';
import styles from './styles.module.css';

export default function QuantityCounter({ value, onChange, min = 1, max = 99, size = 'md' }) {
  return (
    <div className={`${styles.counter} ${styles[size]}`}>
      <button
        type="button"
        className={styles.button}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Уменьшить количество"
      >
        <img src={minusIcon} alt="" />
      </button>
      <span className={styles.value} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={styles.button}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Увеличить количество"
      >
        <img src={plusIcon} alt="" />
      </button>
    </div>
  );
}
