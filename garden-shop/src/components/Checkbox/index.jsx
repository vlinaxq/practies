import checkIcon from '../../assets/icons/check.svg';
import styles from './styles.module.css';

export default function Checkbox({ label, checked, onChange }) {
  return (
    <label className={styles.checkbox}>
      <span className={styles.label}>{label}</span>
      <input
        type="checkbox"
        className={styles.input}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className={styles.box}>
        <img src={checkIcon} alt="" className={styles.icon} />
      </span>
    </label>
  );
}
