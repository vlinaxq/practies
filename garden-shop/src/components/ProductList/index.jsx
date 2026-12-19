import ProductCard from '../ProductCard';
import styles from './styles.module.css';

export default function ProductList({ products, emptyText = 'Товары не найдены' }) {
  if (products.length === 0) {
    return <p className={styles.empty}>{emptyText}</p>;
  }

  return (
    <ul className={styles.list}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
