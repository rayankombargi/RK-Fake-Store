import styles from './HomePerks.module.css';

export default function HomePerks() {
  return (
    <section className={styles.perks}>
      <div className={styles.perk}>
        <h3>Free shipping</h3>
        <p>On every order over $50.</p>
      </div>
      <div className={styles.perk}>
        <h3>Easy returns</h3>
        <p>30 days, no questions asked.</p>
      </div>
      <div className={styles.perk}>
        <h3>Secure payment</h3>
        <p>Your details are always protected.</p>
      </div>
    </section>
  );
}
