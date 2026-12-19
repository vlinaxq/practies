import Checkbox from '../Checkbox';
import SortSelect from '../SortSelect';
import { SORT_OPTIONS } from '../../utils/sortOptions';
import styles from './styles.module.css';

export default function ProductFilters({ filters, onChange, showDiscountFilter = true }) {
  return (
    <div className={styles.filters}>
      <div className={styles.group}>
        <span className={styles.label}>Цена</span>
        <input
          type="number"
          min="0"
          inputMode="decimal"
          className={styles.input}
          placeholder="от"
          aria-label="Цена от"
          value={filters.priceFrom}
          onChange={(event) => onChange('priceFrom', event.target.value)}
        />
        <input
          type="number"
          min="0"
          inputMode="decimal"
          className={styles.input}
          placeholder="до"
          aria-label="Цена до"
          value={filters.priceTo}
          onChange={(event) => onChange('priceTo', event.target.value)}
        />
      </div>

      {showDiscountFilter && (
        <Checkbox
          label="Товары со скидкой"
          checked={filters.onlyDiscounted}
          onChange={(checked) => onChange('onlyDiscounted', checked)}
        />
      )}

      <div className={styles.group}>
        <span className={styles.label}>Сортировка</span>
        <SortSelect
          value={filters.sort}
          options={SORT_OPTIONS}
          onChange={(value) => onChange('sort', value)}
        />
      </div>
    </div>
  );
}
