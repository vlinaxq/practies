import { Link } from 'react-router-dom';
import styles from './styles.module.css';

export default function Button({
  variant = 'green',
  size = 'md',
  to,
  className = '',
  children,
  ...props
}) {
  const classNames = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ');

  if (to) {
    return (
      <Link to={to} className={classNames} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classNames} {...props}>
      {children}
    </button>
  );
}
