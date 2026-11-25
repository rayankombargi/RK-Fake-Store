import styles from './product.module.css'
import { Suspense } from 'react';
import ProductPanel from './components/productPanel';

export default function Product() {
    
    return (
        <Suspense>
        <div className={styles.product}>
            <ProductPanel/>
        </div>
        </Suspense>

    )
}