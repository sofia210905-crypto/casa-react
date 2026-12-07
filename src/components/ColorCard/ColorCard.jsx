import styles from './ColorCard.module.css';

export default function ColorCard({ color }) {
  return (
    <div className={styles.card}>
      <span className={styles.circle} style={{ background: color }} />
    </div>
  );
}
