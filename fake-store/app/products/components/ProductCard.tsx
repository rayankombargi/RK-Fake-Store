'use client';

import styles from './ProductCard.module.css'
import {memo, useEffect, useState, useRef, MouseEvent } from 'react';
import { Product } from '@/services/productService';
import { truncate, useCart } from '@/app/context/MainContext';
import { useRouter } from 'next/navigation';
import { routes } from '@/app/utils/routes';
import { isInStock, isOnSale, discountedPrice } from '@/services/productService';


export default memo(function ProductCard({product} : {product : Product}) {
    const router = useRouter();
    const cartButtonRef = useRef<HTMLButtonElement | null>(null);


    const navToProduct = (key : number, e : MouseEvent<HTMLDivElement>) => {
        if (cartButtonRef.current && e.nativeEvent.composedPath().includes(cartButtonRef.current)) {
            return;
        }
        router.push(routes.product(key));
    }

    const {cart, setCart} = useCart();
    const triggerAddToCart = (id : number) => {
        if (isInStock(product))
            setCart((cart: Record<number, number>) => ({...cart, [id]: Math.min((cart[id] ?? 0) + 1, product.stockQuantity)}));
    }


    const maxTitleLen =  65;
    
    return (
        <div className={styles.card} onClick={(e) => navToProduct(product.id, e)}>
            {
                isOnSale(product) && (
                    <div className={styles.saleBadge}>
                        {product.discountPercentage}% off
                    </div>
                )
            }
            <img
                src={product.image}
                alt="prodImg"
                width={256}
                height={256}
                sizes="(max-width: 40rem) 45vw, 14rem"
                className={styles.icon}
            />
            <div className={styles.cardInfo}>
                <span className={styles.name}>{truncate(product.title, maxTitleLen)}</span>
                {
                    product.discountPercentage && isOnSale(product) ? (
                        <p className={styles.price}>
                            <span className={styles.salePrice}>${discountedPrice(product).toFixed(2)}</span>
                            <s className={styles.strikedPrice}>${product.price.toFixed(2)}</s>
                            <span className={styles.currency}>USD</span>
                        </p>
                    ) : (
                        <p className={styles.price}>${product.price} USD</p>
                    )
                }
                <button className={styles.cartButton}
                    onClick={() => triggerAddToCart(product.id)}
                    ref={cartButtonRef}
                    disabled={!isInStock(product)}
                >
                    {isInStock(product) ? (<>Add To Cart</>) : (<>Out Of Stock</>)}
                </button>
            </div>


        </div>
    )
})
