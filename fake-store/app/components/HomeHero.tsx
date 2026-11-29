import Link from "next/link";
import styles from './HomeHero.module.css';
import { routes } from '@/app/utils/routes';

export default function HomeHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.title}>
          Everything you need, <span className={styles.highlight}>all in one store.</span>
        </h1>
        <p className={styles.subtitle}>
          Discover clothing, jewelery and electronics at honest prices.
          Fast checkout, easy returns, and new arrivals every week.
        </p>

        <div className={styles.actions}>
          <Link href={routes.products} className={styles.primaryButton}>
            Shop now
          </Link>
        </div>

        <ul className={styles.stats}>
          <li className={styles.stat}>
            <strong>20+</strong>
            <span>Products</span>
          </li>
          <li className={styles.stat}>
            <strong>4</strong>
            <span>Categories</span>
          </li>
          <li className={styles.stat}>
            <strong>Free</strong>
            <span>Returns</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
