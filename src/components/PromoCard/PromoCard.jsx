import styles from './PromoCard.module.css';

export default function PromoCard({ number, caption }) {
  return (
    <div className={styles.card}>
      <span className={styles.number}>{number}</span>
      <h2 className={styles.caption}>{caption}</h2>
    </div>
  );
}
