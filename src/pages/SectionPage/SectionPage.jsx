import styles from './SectionPage.module.css';

// Заглушка для разделов меню
export default function SectionPage({ title }) {
  return (
    <section>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.text}>Раздел в разработке — скоро здесь появится контент.</p>
    </section>
  );
}
