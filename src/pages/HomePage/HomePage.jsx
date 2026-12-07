import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button.jsx';
import styles from './HomePage.module.css';

const STEPS = [
  { number: '01', title: 'Идея' },
  { number: '02', title: 'Подход' },
  { number: '03', title: 'Результат' },
];

export default function HomePage() {
  return (
    <>
      <p className={styles.eyebrow}>Создано с вниманием</p>

      <section className={styles.hero}>
        <article className={styles.promo}>
          <span className={styles.promoNumber}>01</span>
          <h2 className={styles.promoCaption}>Создавайте</h2>
        </article>

        <div>
          <h1 className={styles.title}>
            Ближе к природе.
            <br />
            Ближе к важному.
          </h1>

          <p className={styles.description}>
            Исследуйте возможности, находите вдохновение и выбирайте то, что подходит именно вам.
          </p>

          <div className={styles.actions}>
            <Button as={Link} to="/ideas" variant="sage" className={styles.moreButton}>
              Подробнее
            </Button>

            <div className={styles.colors}>
              <div className={styles.colorCard}>
                <span className={`${styles.swatch} ${styles.sage}`} />
              </div>
              <div className={styles.colorCard}>
                <span className={`${styles.swatch} ${styles.brown}`} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ol className={styles.steps}>
        {STEPS.map((step) => (
          <li key={step.number} className={styles.step}>
            <span className={styles.stepNumber}>{step.number}</span>
            <h3 className={styles.stepTitle}>{step.title}</h3>
          </li>
        ))}
      </ol>

      <p className={styles.variant}>Вариант 14 / 30</p>
    </>
  );
}
