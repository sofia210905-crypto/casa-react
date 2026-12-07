import styles from './StepCard.module.css';

export default function StepCard({ number, title }) {
  return (
    <li className={styles.card}>
      <span className={styles.number}>{number}</span>
      <h3 className={styles.title}>{title}</h3>
    </li>
  );
}
