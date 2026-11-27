'use client';
import styles from './productContainer.module.css'
import { memo, useState } from "react";
import { useProduct } from '@/app/context/productContext';
import { useCart } from '@/app/context/MainContext';
import { Product } from '@/app/services/productService';
import { useRouter } from 'next/navigation';
import { routes, toCategory } from '@/app/utils/routes';

export default memo(function ProductContainer() {
    const {product, loading} = useProduct();
    const {setCart} = useCart();
    const router = useRouter();
    const [cartQuantity, setCartQuantity]= useState<number>(1);

    const directToCategory = (cat : string) => {
        router.push(routes.productsFilter(toCategory(cat),null));
    }
    const triggerAddToCart = (id : number) => {
        setCart((cart: Record<number, number>) => ({ ...cart, [id]: (cart[id] ?? 0) + cartQuantity }))
    }
    const validateCartQuantity = (e : number) => {
        const quantity = Math.max(e, 1);
        setCartQuantity(quantity);
    }
    const decreaseQuantity = () => {
        const newQuantity = cartQuantity - 1;
        validateCartQuantity(newQuantity);
    }
    const increaseQuantity = () => {
        const newQuantity = cartQuantity + 1;
        validateCartQuantity(newQuantity);       
    }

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
                <span className={styles.category} onClick={() => directToCategory(product.category)}>{product.category}</span>
                <h1 className={styles.title}>{product.title}</h1>
                <p className={styles.price}>${product.price.toFixed(2)}</p>

                <h2 className={styles.descriptionHeading}>Description</h2>
                <p className={styles.description}>{product.description}</p>

                <h2 className={styles.descriptionHeading}>Quantity</h2>
                <div className={styles.quantity}>
                    <button type="button" onClick={decreaseQuantity} className={styles.quantityIncreaseDecrease} aria-label="Decrease quantity">
                        -
                    </button>
                    <input
                        className={styles.quantityInput}
                        value={cartQuantity}
                        onChange={(e) => validateCartQuantity(Number(e.target.value))}
                        type="number"
                        min={1}
                        aria-label="Quantity"
                    />
                    <button type="button" onClick={increaseQuantity} className={styles.quantityIncreaseDecrease} aria-label="Increase quantity">
                        +
                    </button>
                </div>
                <button type="button" className={styles.addToCart}
                    onClick={() => triggerAddToCart(product.id)}
                >
                    Add to cart
                </button>
            </div>
        </section>
    )
})
