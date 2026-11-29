import styles from './page.module.css';
import HomeHero from '@/app/components/HomeHero';
import HomeCategories from '@/app/components/HomeCategories';
import HomePerks from '@/app/components/HomePerks';

export default function Home() {
  return (
    <main className={styles.page}>
      <HomeHero />
      <HomeCategories />
      <HomePerks />
    </main>
  );
}
