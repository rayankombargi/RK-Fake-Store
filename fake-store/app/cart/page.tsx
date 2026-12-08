

import styles from './cart.module.css'
import CartContainer from './components/CartContainer';
import CartDetailsProvider from '../context/cartContext';
import { Suspense } from 'react';

export default function Cart() {

    return (
        <div className={styles.cart}>
            <Suspense fallback={null}>
                <CartDetailsProvider>
                    <h1 className={styles.cartTitle}>Cart</h1>
                    <CartContainer/>
                </CartDetailsProvider>
            </Suspense>
        </div>
    );
}