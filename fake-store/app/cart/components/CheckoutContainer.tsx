'use client';

import styles from './CheckoutContainer.module.css'
import { useRouter } from 'next/navigation';
import { routes } from '@/app/utils/routes';

export default function ProceedToCheckoutSection({totalBill} : {totalBill : number}) {
    const router = useRouter();
    const directToCheckout = () => {
        router.push(routes.checkout);
    }
    return (
        <div className={styles.checkoutContainer}>
            <p>Total Bill: ${totalBill}</p>
            <button className={styles.checkoutButton}
                onClick={directToCheckout}
            >
                Proceed to checkout
            </button>
        </div>
    )
}