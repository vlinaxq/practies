import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../../store/slices/cartSlice';
import logo from '../../assets/icons/logo.svg';
import bagIcon from '../../assets/icons/bag.svg';
import styles from './styles.module.css';

const NAV_LINKS = [
  { to: '/', label: 'Главная', end: true },
  { to: '/categories', label: 'Категории' },
  { to: '/products', label: 'Все товары' },
  { to: '/sales', label: 'Все акции' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cartCount = useSelector(selectCartCount);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} onClick={closeMenu} aria-label="Садовый магазин — на главную">
          <img src={logo} alt="" width="48" height="48" />
        </Link>

        <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`} aria-label="Основное меню">
          <ul className={styles.list}>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  onClick={closeMenu}
                  className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link to="/cart" className={styles.cart} onClick={closeMenu} aria-label={`Корзина, товаров: ${cartCount}`}>
            <img src={bagIcon} alt="" width="32" height="32" />
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </Link>
          <button
            type="button"
            className={styles.burger}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-label="Открыть меню"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
