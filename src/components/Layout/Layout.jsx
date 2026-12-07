import { Outlet } from 'react-router-dom';
import Header from '../Header/Header.jsx';
import styles from './Layout.module.css';

/** Общий каркас: шапка + содержимое текущего раздела */
export default function Layout() {
  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
