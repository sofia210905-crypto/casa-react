import { Link, NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../../config/navigation.js';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>CASA</Link>

      <nav className={styles.nav}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <Link to="/choose" className={styles.button}>Выбрать</Link>
    </header>
  );
}
