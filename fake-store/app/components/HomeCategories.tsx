import Link from "next/link";
import styles from './HomeCategories.module.css';
import filtersData from '@/app/data/filtersData.json';
import { routes } from '@/app/utils/routes';

type Category = {
  id: string;
  label: string;
  value: string;
  tone?: string;
};

// Categories without a tone (e.g. "All") are not shown as tiles.
const categories = (filtersData.categories as Category[]).filter((category) => category.tone);

export default function HomeCategories() {
  return (
    <section>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Shop by category</h2>
        <Link href={routes.products} className={styles.sectionLink}>
          View all &rarr;
        </Link>
      </div>

      <ul className={styles.categoryGrid}>
        {categories.map((category) => (
          <li key={category.id}>
            <Link
              href={routes.productsFilter(category.value)}
              className={`${styles.categoryTile} ${styles[category.tone!]}`}
            >
              <span className={styles.categoryLabel}>{category.label}</span>
              <span className={styles.categoryArrow}>&rarr;</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
