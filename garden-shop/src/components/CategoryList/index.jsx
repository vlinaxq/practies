import CategoryCard from '../CategoryCard';
import styles from './styles.module.css';

// columns: сколько колонок в сетке на широком экране
export default function CategoryList({ categories, columns = 4 }) {
  return (
    <ul className={styles.list} style={{ '--columns': columns }}>
      {categories.map((category) => (
        <li key={category.id}>
          <CategoryCard category={category} />
        </li>
      ))}
    </ul>
  );
}
