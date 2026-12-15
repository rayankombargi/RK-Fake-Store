'use client';

import styles from './CheckoutContainer.module.css'
import { useRouter } from 'next/navigation';
import { routes } from '@/app/utils/routes';

export default function ProceedToCheckoutSection({subTotalBill} : {subTotalBill : number}) {
    const router = useRouter();
    const directToCheckout = () => {
        router.push(routes.checkout);
    }
    return (
        <div className={styles.checkoutContainer}>
            <p>Subtotal Bill: ${subTotalBill.toFixed(2)}</p>
            <button className={styles.checkoutButton}
                onClick={directToCheckout}
            >
                Proceed to Checkout
            </button>
        </div>
    )
}