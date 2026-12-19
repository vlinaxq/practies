import Button from '../Button';
import styles from './styles.module.css';

export default function SectionHeader({ title, linkText, linkTo }) {
  return (
    <div className={styles.header}>
      <h2 className={styles.title}>{title}</h2>
      <span className={styles.line} />
      {linkText && (
        <Button variant="ghost" to={linkTo}>
          {linkText}
        </Button>
      )}
    </div>
  );
}
