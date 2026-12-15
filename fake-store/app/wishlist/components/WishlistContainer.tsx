'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, MouseEvent } from 'react';
import { useRouter } from 'next/navigation';

import styles from '@/app/components/ItemList.module.css'
import wishlistStyles from './WishlistContainer.module.css'
import { useCart, useUser, useWishlist, truncate } from '@/app/context/MainContext';
import { getSingleProduct, Product } from '@/services/productService';
import { routes } from '@/app/utils/routes';
import PriceTag from '@/app/components/PriceTag';

export default function WishlistContainer() {
    const {currentUser} = useUser();
    const {wishlist, setWishlist, wishlistLoaded} = useWishlist();
    const {cart, setCart} = useCart();
    const [items, setItems] = useState<Product[]>([]);
    const router = useRouter();
    const maxItemTitleLength = 45;

    useEffect(() => {
        if (!wishlistLoaded) return;
        let cancelled = false;
        Promise.all(wishlist.map((id) => getSingleProduct(id))).then((results) => {
            if (cancelled) return;
            setItems(results.filter((p): p is Product => p !== null));
        });
        return () => {
            cancelled = true;
        };
    }, [wishlist, wishlistLoaded]);

    const removeFromWishlist = (id : number) => {
        setWishlist((wishlist) => wishlist.filter((item) => item !== id));
    }

    const addToCart = (product : Product) => {
        setCart((cart) => ({ ...cart, [product.id]: Math.min((cart[product.id] ?? 0) + 1, product.stockQuantity) }));
    }

    const directToProduct = (id : number, e : MouseEvent<HTMLDivElement>) => {
        if ((e.target as HTMLElement).closest('button')) return;
        router.push(routes.product(id));
    }

    if (!currentUser) {
        return (
            <div className={styles.cartContainer}>
                <p className={wishlistStyles.signIn}>
                    <Link href={routes.register}>Sign up</Link> or <Link href={routes.login}>log in</Link> to wishlist products.
                </p>
            </div>
        )
    }

    if (!wishlistLoaded) {
        return (
            <div className={styles.cartContainer}>
                <p className={styles.loading}>Loading Wishlist...</p>
            </div>
        )
    }

    // filter by `wishlist` so a removed item disappears before the refetch finishes
    const visibleItems = items.filter((prod) => wishlist.includes(prod.id));

    return (
        <div className={styles.cartContainer}>
        {
            wishlist.length > 0 ? (     // not `visibleItems`: it's empty while products are fetched
                <div className={styles.cartItemList}>
                    {visibleItems.map((prod) => (
                        <div className={styles.cartItemRow} key={prod.id} onClick={(e) => directToProduct(prod.id, e)}>
                            <img
                                src={prod.image}
                                height={38}
                                width={32}
                                alt=""
                                className={styles.itemIcon}
                            />
                            <p className={styles.cartItemTitle}>{truncate(prod.title,maxItemTitleLength)}</p>
                            <PriceTag product={prod}/>

                            <button type="button" className={wishlistStyles.addToCart}
                                onClick={() => addToCart(prod)}
                                disabled={(cart[prod.id] ?? 0) >= prod.stockQuantity}
                            >
                                {prod.stockQuantity > 0 ? 'Add to cart' : 'Out of stock'}
                            </button>

                            <button type="button" className={styles.removeButton} aria-label={`Remove ${prod.title} from wishlist`}
                                onClick={() => removeFromWishlist(prod.id)}
                            >
                                <Image className={styles.removeIcon}
                                    src='/x_light.svg'
                                    height={32}
                                    width={32}
                                    alt=""
                                />
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <p className={styles.empty}>No products in your wishlist!</p>
            )
        }
        </div>
    )
}
