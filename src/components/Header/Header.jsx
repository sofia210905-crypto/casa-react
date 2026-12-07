import { Link, NavLink } from 'react-router-dom';
import Button from '../Button/Button.jsx';
import { CHOOSE_ITEM, NAV_ITEMS } from '../../config/navigation.js';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        CASA
      </Link>

      <nav className={styles.nav}>
        <ul className={styles.list}>
          {NAV_ITEMS.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <Button as={Link} to={CHOOSE_ITEM.path} variant="brown" className={styles.cta}>
        {CHOOSE_ITEM.title}
      </Button>
    </header>
  );
}
