import styles from './success.module.css'
import Image from 'next/image'

export default function Success({}) {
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
        </div>
    )
}