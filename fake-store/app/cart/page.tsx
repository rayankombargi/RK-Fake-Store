'use client'

import styles from './cart.module.css'
import { useEffect } from 'react';

export default function Cart() {
    useEffect(() => {
        console.log('Render Cart');
    })
    return (
        <div className={styles.cart}>
            <h1 className={styles.cartTitle}>Cart</h1>
        </div>
    );
}