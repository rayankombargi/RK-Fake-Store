
import styles from './discover.module.css'
import DiscoverProvider from './components/discoverContext';
import Filters from './components/Filters';
import ProductList from './components/ProductList';
import { Suspense } from 'react';

export default function Discover() {


    return (
     <div className={styles.discover}>
        <DiscoverProvider>
            <Suspense>
            <h1 className={styles.discoverTitle}>Discover Our Products!</h1>
            <Filters/>
            <ProductList/>
            </Suspense>
        </DiscoverProvider>
     </div>   
    )
}