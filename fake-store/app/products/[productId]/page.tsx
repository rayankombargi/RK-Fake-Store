
import styles from './product.module.css'
import { Suspense } from 'react';
import ProductContainer from './components/productContainer';
import ProductProvider from '../../context/productContext';

export const instant = false

export default async function Product({params} : {
    params: Promise<{productId : string}>
}) {
    const { productId } = await params;

    return (
        <Suspense fallback={null}>
        <ProductProvider productId={Number(productId)}>
            <div className={styles.product}>
                <ProductContainer/>
            </div>
        </ProductProvider>
        </Suspense>
    )
}