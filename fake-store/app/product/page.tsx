import styles from './product.module.css'
import { Suspense } from 'react';
import ProductContainer from './components/productContainer';
import ProductProvider from '../context/productContext';
export default function Product() {
    
    return (
        <Suspense>
        <ProductProvider>

            <div className={styles.product}>
                <ProductContainer/>
            </div>
        </ProductProvider>
        </Suspense>
    )
}