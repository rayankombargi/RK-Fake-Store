import styles from './checkout.module.css'
import { Product } from '../../services/productService'
import CartDetailsProvider from '../context/cartContext'
import { Suspense } from 'react'
import BackToCart from './components/BackToCart'
import CheckoutContainer from './components/CheckoutContainer'

export default function Checkout() {
    return (
        <div className={styles.checkout}>
            <Suspense fallback={null}>
            <CartDetailsProvider>
                <div className={styles.checkoutTop}>
                    <BackToCart/>
                    <h1 className={styles.checkoutTitle}>Checkout</h1>
                </div>
                <CheckoutContainer/>

            </CartDetailsProvider>
            </Suspense>
        </div>
    )
}