'use client';
import Image from 'next/image';
import styles from './CartContainer.module.css'
import { useEffect, useState, useRef, MouseEvent } from 'react';
import { useCart } from '@/app/context/MainContext';
import { useCartDetails } from '@/app/context/cartContext';
import { truncate } from '@/app/context/MainContext';
import ProceedToCheckoutSection from './CheckoutContainer';
import { useRouter } from 'next/navigation';
import { routes } from '@/app/utils/routes';

export default function CartContainer() {
    const { cart, setCart } = useCart();
    const maxItemTitleLength = 45;
    const {cartItems, subTotalBill, loadingCartDetails} = useCartDetails();
    const router = useRouter();
    const quantityRef = useRef<HTMLDivElement | null>(null);

    const triggerRemoveFromCart = (id : number) => {
        setCart((cart: Record<number, number>) => {
            const next = {...cart};
            delete next[id]
            return next;
        })
    }

    const increaseItemQuantity = (id : number) => {
        setCart((cart: Record<number, number>) => {
            const next = {...cart};
            const quantity = (next[id] ?? 0) + 1;

            next[id] = quantity
            return next;
        })
    }
    const decreaseItemQuantity = (id : number ) => {
        setCart((cart: Record<number, number>) => {
            const next = {...cart};
            const quantity = (next[id] ?? 0) - 1;

            if (quantity > 0) {
                next[id] = quantity
            } 
            return next;
        })
    }
    const validateItemQuantity = (e: number, id: number) => {
        if (e >= 1) {
            setCart((cart: Record<number,number>) => {
                const next = {...cart};
                next[id] = e;
                return next;
            })
        }
    }

    const directToProduct = (id : number, e : MouseEvent<HTMLDivElement>) => {
        if ((quantityRef.current) && e.nativeEvent.composedPath().includes(quantityRef.current)) {
            return;
        }

        router.push(routes.product(id));
    }

    if (loadingCartDetails) {
        return (
            <div className={styles.cartContainer}>
                <p className={styles.loading}>Loading Cart...</p>
            </div>
        )
    }

    return (
        <div className={styles.cartContainer}>
        {
            cartItems.length > 0 ? (
                <>
                <div className={styles.cartItemList}>
                    {cartItems.map((prod, index) => (
                        <div className={styles.cartItemRow} key={index} onClick={(e) => directToProduct(prod.id, e)}>
                            <img
                                src={prod.image}
                                height={38}
                                width={32}
                                alt=""
                                className={styles.itemIcon}
                            />
                            <p className={styles.cartItemTitle}>{truncate(prod.title,maxItemTitleLength)}</p>
                            <p>${prod.price * cart[prod.id]}</p>
                            <div ref={quantityRef} className={styles.quantity}>
                                <button type="button" onClick={() => decreaseItemQuantity(prod.id)} className={styles.quantityIncreaseDecrease} aria-label="Decrease quantity">
                                    -
                                </button>
                                <input
                                    className={styles.quantityInput}
                                    value={cart[prod.id]}
                                    onChange={(e) => validateItemQuantity(Number(e.target.value), prod.id)}
                                    type="number"
                                    min={1}
                                    aria-label="Quantity"
                                />
                                <button type="button" onClick={() => increaseItemQuantity(prod.id)} className={styles.quantityIncreaseDecrease} aria-label="Increase quantity">
                                    +
                                </button>
                            </div>

                            <button type="button" className={styles.removeButton} aria-label={`Remove ${prod.title} from cart`} 
                                onClick={(e) => triggerRemoveFromCart(prod.id)}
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
                <ProceedToCheckoutSection subTotalBill={subTotalBill}/>
                </>
            ) : (
                <p className={styles.empty}>No products added to the cart!</p>
            )
        }
        </div>

    )
}