'use client'

import styles from './BackToCart.module.css'
import { useRouter } from 'next/navigation'
import { routes } from '@/app/utils/routes';

export default function ReturnToCart() {
    const router = useRouter();

    const triggerBackToCart = () => {
       router.push(routes.cart); 
    }
    return (
        <button className={styles.CartButton} onClick={triggerBackToCart}>
            Back to Cart
        </button>
    )
}