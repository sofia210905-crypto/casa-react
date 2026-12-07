import { Link } from 'react-router-dom';
import PromoCard from '../../components/PromoCard/PromoCard.jsx';
import ColorCard from '../../components/ColorCard/ColorCard.jsx';
import StepCard from '../../components/StepCard/StepCard.jsx';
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
        <PromoCard number="01" caption="Создавайте" />

        <div>
          <h1 className={styles.title}>
            Ближе к природе.
            <br />
            Ближе к важному.
          </h1>
          <p className={styles.text}>
            Исследуйте возможности, находите вдохновение и выбирайте то, что подходит именно вам.
          </p>

          <div className={styles.actions}>
            <Link to="/ideas" className={styles.button}>Подробнее</Link>
            <ColorCard color="var(--sage)" />
            <ColorCard color="var(--brown)" />
          </div>
        </div>
      </section>

      <ol className={styles.steps}>
        {STEPS.map((step) => (
          <StepCard key={step.number} number={step.number} title={step.title} />
        ))}
      </ol>

      <p className={styles.variant}>Вариант 14 / 30</p>
    </>
  );
}
