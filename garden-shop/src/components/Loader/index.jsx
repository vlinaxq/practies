import styles from './styles.module.css';

export default function Loader() {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <span className={styles.spinner} />
      <span className={styles.text}>Загрузка...</span>
    </div>
  );
}
