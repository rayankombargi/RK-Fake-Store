'use client';
import styles from './productContainer.module.css'
import { memo } from "react";
import { useProduct } from '@/app/context/productContext';

export default memo(function ProductContainer() {
    const {product, loading} = useProduct();

    if (loading) {
        return (
            <section className={styles.productContainer} aria-busy="true">
                <div className={`${styles.imageWrapper} ${styles.skeleton}`} />
                <div className={styles.details}>
                    <div className={`${styles.skeleton} ${styles.skeletonLine}`} />
                    <div className={`${styles.skeleton} ${styles.skeletonLine}`} />
                    <div className={`${styles.skeleton} ${styles.skeletonBlock}`} />
                </div>
            </section>
        )
    }

    if (!product) {
        return <p className={styles.empty}>Product not found.</p>
    }

    return (
        <section className={styles.productContainer}>
            <div className={styles.imageWrapper}>
                <img
                    className={styles.image}
                    src={product.image}
                    alt={product.title}
                />
            </div>

            <div className={styles.details}>
                <span className={styles.category}>{product.category}</span>
                <h1 className={styles.title}>{product.title}</h1>
                <p className={styles.price}>${product.price.toFixed(2)}</p>

                <h2 className={styles.descriptionHeading}>Description</h2>
                <p className={styles.description}>{product.description}</p>

                <button type="button" className={styles.addToCart}>
                    Add to cart
                </button>
            </div>
        </section>
    )
})
