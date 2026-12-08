import styles from './success.module.css'
import Image from 'next/image'
import Link from 'next/link'
import OrderReceiptButton from './components/OrderReceiptButton'
import { Suspense } from 'react'
import { routes } from '@/app/utils/routes'

export default async function Success({params} : 
    PageProps<'/checkout/success/[orderId]'>
) {
    const {orderId} = await params;
    return (
        <div className={styles.transactionSuccess}>
            <div className={styles.successMessage}>
                <Image
                    src='/success.svg'
                    height={32}
                    width={32}
                    alt=""
                    className={styles.successIcon}
                
                ></Image>
                <p>Checkout Successful</p>
            </div>
            <div className={styles.actions}>
                <Link href={routes.products} className={styles.continueButton}>
                    Continue Shopping
                </Link>
                <Suspense fallback={null}>
                    {
                        params.then(({orderId}) =>
                            <OrderReceiptButton orderId={orderId}/>
                        )
                    }
                </Suspense>
            </div>
        </div>
    )
}