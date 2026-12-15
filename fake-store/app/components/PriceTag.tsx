'use client';
import styles from './PriceTag.module.css'
import { Product, isOnSale, discountedPrice } from '@/services/productService';


export default function PriceTag({product, quantity = 1, className = ''} : {product : Product, quantity? : number, className? : string}) {
    const original = product.price * quantity;

    if (!isOnSale(product)) {
        return <p className={className}>${original.toFixed(2)}</p>
    }

    return (
        <div className={`${styles.priceTag} ${className}`}>
            <span className={styles.salePrice}>${(discountedPrice(product) * quantity).toFixed(2)}</span>
            <s className={styles.strikedPrice}>${original.toFixed(2)}</s>
        </div>
    )
}
