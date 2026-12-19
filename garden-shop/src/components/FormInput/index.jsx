import styles from './styles.module.css';

// variant: 'banner' (на зелёном фоне) или 'order' (на светлом фоне)
export default function FormInput({ variant = 'order', error, ref, ...props }) {
  return (
    <div className={styles.field}>
      <input
        ref={ref}
        className={`${styles.input} ${styles[variant]} ${error ? styles.invalid : ''}`}
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error && (
        <p className={`${styles.error} ${styles[`${variant}Error`]}`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
