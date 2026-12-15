'use client';
import styles from './productContainer.module.css'
import Image from 'next/image';
import { memo, useEffect, useState } from "react";
import { useProduct } from '@/app/context/productContext';
import { useCart, useUser, useWishlist } from '@/app/context/MainContext';
import { Product } from '@/services/productService';
import { Category, getCategory } from '@/services/categoryService';
import { useRouter } from 'next/navigation';
import { routes, toCategory } from '@/app/utils/routes';
import { isInStock } from '@/services/productService';

import RatingContainer from './RatingContainer';
import PriceTag from '@/app/components/PriceTag';

export default memo(function ProductContainer() {
    const {product, loading} = useProduct();
    const {cart, setCart} = useCart();
    const {wishlist, setWishlist} = useWishlist();
    const {currentUser} = useUser();
    const router = useRouter();
    const [cartQuantity, setCartQuantity]= useState<number>(1);
    const [category, setCategory] = useState<Category | null>(null);

    useEffect(() => {
        let cancelled = false;

        if (!product) {
            setCategory(null);
            return;
        }

        Promise.resolve(getCategory(product.categoryId)).then((value) => {
            if (!cancelled) setCategory(value);
        });

        return () => {
            console.log(category, product)
            cancelled = true;
        };
    }, [product]);

    useEffect(() => {
        if (!product) {
            return;
        }
        setCartQuantity(Math.min(cart[product.id] ?? 1, product.stockQuantity));
    }, [product])

    const directToCategory = (cat : string) => {
        router.push(routes.productsFilter(toCategory(cat),null));
    }
    const triggerAddToCart = (id : number) => {
        if (product && isInStock(product))
            setCart((cart: Record<number, number>) => ({ ...cart, [id]: Math.min((cart[id] ?? 0) + cartQuantity, product.stockQuantity) }))
    }
    const validateCartQuantity = (value : number) => {
        if (!product || !isInStock(product)) return;
        const quantity = Math.trunc(value) || 1;   // whole numbers only; NaN becomes 1
        setCartQuantity(Math.min(Math.max(quantity, 1), product.stockQuantity));
    }
    const decreaseQuantity = () => {
        const newQuantity = cartQuantity - 1;
        validateCartQuantity(newQuantity);
    }
    const increaseQuantity = () => {
        const newQuantity = product ? Math.min(cartQuantity + 1, product?.stockQuantity) : cartQuantity + 1;
        validateCartQuantity(newQuantity);       
    }

    const triggerAddToRemoveFromWishlist = (id : number) => {
        if (product) {
            if (wishlist.includes(id)) {
                setWishlist(wishlist.filter((productId) => productId !== id));
            } else {
                setWishlist([...wishlist, id]);
            }
        }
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
                {
                    category && (
                        <span className={styles.category} onClick={() => directToCategory(category.value)}>{category.label}</span>

                    )
                }
                <h1 className={styles.title}>{product.title}</h1>
                <PriceTag product={product} className={styles.price}/>

                <RatingContainer productRating={product.rating}/>
                
                <h2 className={styles.descriptionHeading}>Description</h2>
                <p className={styles.description}>{product.description}</p>
                {
                    product && (
                        product.stockQuantity > 0 ? (
                        <>
                            <h2 className={styles.descriptionHeading}>Available Stock: {product.stockQuantity}</h2>
                        </>
                        ) :
                        (
                        <>
                            <h2 className={styles.outOfStockHeading}>Out Of Stock</h2>
                        </>                             
                        )
                    )
                }
                {
                    isInStock(product) && (
                        <>
                            <h2 className={styles.descriptionHeading}>Quantity</h2>
                            <div className={styles.quantity}>
                                <button type="button" onClick={decreaseQuantity} className={styles.quantityIncreaseDecrease} aria-label="Decrease quantity" disabled={!isInStock(product)}>
                                    -
                                </button>
                                <input
                                    className={styles.quantityInput}
                                    value={cartQuantity}
                                    onChange={(e) => validateCartQuantity(Number(e.target.value))}
                                    type="number"
                                    min={1}
                                    max={product.stockQuantity}
                                    aria-label="Quantity"
                                    aria-disabled={!isInStock(product)}
                                />
                                <button type="button" onClick={increaseQuantity} className={styles.quantityIncreaseDecrease} aria-label="Increase quantity"  
                                disabled={!isInStock(product) && cart[product.id] >= product.stockQuantity}>
                                    +
                                </button>
                            </div>
                        </>
                    )
                }

                <div className={styles.actionButtons}>
                    {
                        isInStock(product) && (
                            <button type="button" className={styles.addToCart}
                                onClick={() => triggerAddToCart(product.id)}
                                disabled={!isInStock(product)}
                            >
                                Add to cart
                            </button>
                        )
                    }
                    {
                        currentUser && (
                            <button type="button" className={styles.addToWishlist}
                                onClick={() => triggerAddToRemoveFromWishlist(product.id)}
                            >
                                <Image
                                    src='/wishlist_light.svg'
                                    width={20}
                                    height={20}
                                    alt=""
                                />
                                wishlist
                            </button>   
                        )
                    }
                </div>

            </div>
        </section>
    )
})
