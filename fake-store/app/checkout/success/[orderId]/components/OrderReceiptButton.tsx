'use client';

import styles from './OrderReceiptButton.module.css'
import Link from 'next/link';
import { routes } from '@/app/utils/routes';

export default function OrderReceiptButton({orderId} : {orderId : string}) {
    return (
        <Link href={routes.orderReceipt(orderId)} target="_blank" className={styles.orderReceiptButton}>
            <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/>
                <path d="M9 8h6M9 12h6"/>
            </svg>
            View Order Receipt
        </Link>
    )
}
