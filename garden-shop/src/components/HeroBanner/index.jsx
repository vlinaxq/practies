import Button from '../Button';
import heroImage from '../../assets/images/hero.svg';
import styles from './styles.module.css';

export default function HeroBanner() {
  return (
    <section className={styles.hero} style={{ backgroundImage: `url(${heroImage})` }}>
      <div className={`container ${styles.inner}`}>
        <h1 className={styles.title}>Скидки на товары для сада!</h1>
        <Button to="/sales" size="sm" className={styles.button}>
          Смотреть акции
        </Button>
      </div>
    </section>
  );
}
