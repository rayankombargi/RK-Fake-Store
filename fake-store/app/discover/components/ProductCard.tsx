'use client';

import styles from './ProductCard.module.css'
import {memo, useEffect, useState } from 'react';
import { Product } from '@/app/services/productService';
import { truncate } from '@/app/context/MainContext';
import { useRouter } from 'next/navigation';
import { routes } from '@/app/utils/routes';

export default memo(function ProductCard({product} : {product : Product}) {
    const router = useRouter();
    const navToProduct = (key : number) => {
        router.push(routes.product(key));
    }

    const maxTitleLen =  65;
    return (
        <div className={styles.card} onClick={() => navToProduct(product.id)}>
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
                <p className={styles.price}>${product.price} USD</p>
                <button className={styles.cartButton}>
                    Add To Cart
                </button>
            </div>


        </div>
    )
})
