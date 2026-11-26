import styles from './ProductCardEmpty.module.css'
import { memo } from 'react';

export default memo(function ProductCardEmpty() {
    return (
        <div className={styles.card} aria-hidden="true">
            <div className={`${styles.icon} ${styles.skeleton}`} />
            <div className={styles.cardInfo}>
                <div className={styles.name}>
                    <div className={`${styles.skeleton} ${styles.nameLine}`} />
                    <div className={`${styles.skeleton} ${styles.nameLine} ${styles.nameLineShort}`} />
                </div>
                <div className={`${styles.skeleton} ${styles.price}`} />
                <div className={`${styles.skeleton} ${styles.cartButton}`} />
            </div>
        </div>
    )
})
