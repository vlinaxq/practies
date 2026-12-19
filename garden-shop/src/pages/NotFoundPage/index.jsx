import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import Button from '../../components/Button';
import cactus from '../../assets/images/cactus.svg';
import styles from './styles.module.css';

export default function NotFoundPage() {
  useDocumentTitle('Страница не найдена');

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.code} aria-label="Ошибка 404">
        <span className={styles.digit}>4</span>
        <img src={cactus} alt="" className={styles.cactus} />
        <span className={styles.digit}>4</span>
      </div>

      <h1 className={styles.title}>Страница не найдена</h1>
      <p className={styles.text}>
        К сожалению, запрошенная страница не существует.
        <br />
        Вернитесь на главную страницу.
      </p>
      <Button to="/" size="sm" className={styles.button}>
        На главную
      </Button>
    </div>
  );
}
