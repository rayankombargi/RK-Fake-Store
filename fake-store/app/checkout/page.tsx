import styles from './checkout.module.css'
import { Product } from '../services/productService'
import CartDetailsProvider from '../context/cartContext'
import { Suspense } from 'react'

export default function Checkout() {
    return (
        <div className={styles.checkout}>
            <Suspense>
            <CartDetailsProvider>
                <h1 className={styles.checkoutTitle}>Checkout</h1>


            </CartDetailsProvider>
            </Suspense>
        </div>
    )
}