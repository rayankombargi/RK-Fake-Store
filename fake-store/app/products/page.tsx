
import styles from './products.module.css'
import ProductsProvider from '../context/productsContext';
import Filters from './components/Filters';
import ProductList from './components/ProductList';
import { Suspense } from 'react';

export default function Products() {


    return (
     <div className={styles.products}>
        <ProductsProvider>
            <Suspense fallback={null}>
            <h1 className={styles.productsTitle}>Discover Our Products!</h1>
            <Filters/>
            <ProductList/>
            </Suspense>
        </ProductsProvider>
     </div>   
    )
}