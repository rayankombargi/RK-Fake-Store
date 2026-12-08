'use client';
import Image from 'next/image';
import styles from '@/app/components/ItemList.module.css'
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

    const increaseItemQuantity =  (id : number, stockQuantity : number) => {
        setCart((cart: Record<number, number>) => {
            const next = {...cart};
            const quantity = Math.min(stockQuantity, (next[id] ?? 0) + 1);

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
    const validateItemQuantity = (e: number, id: number, stockQuantity : number) => {
        if (e >= 1 && Number.isInteger(e)) {
            setCart((cart: Record<number,number>) => {
                const next = {...cart};
                next[id] = Math.min(e, stockQuantity);
                return next;
            })
        }
    }

    const directToProduct = (id : number, e : MouseEvent<HTMLDivElement>) => {
        if ((e.target as HTMLElement).closest('button, input')) return;
        router.push(routes.product(id));
    }

    useEffect(() => {
        const overCarted = cartItems.filter((prod) => prod.stockQuantity < cart[prod.id])
        overCarted.forEach((prod) => validateItemQuantity(cart[prod.id], prod.id, prod.stockQuantity))
        const soldOut = cartItems.filter((prod) => prod.stockQuantity <= 0);
        soldOut.forEach((prod) => triggerRemoveFromCart(prod.id));
    }, [cartItems]);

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
                    {cartItems.map((prod) => (
                        prod.stockQuantity > 0 && cart[prod.id] ? (
                        <div className={styles.cartItemRow} key={prod.id} onClick={(e) => directToProduct(prod.id, e)}>
                            <img
                                src={prod.image}
                                height={38}
                                width={32}
                                alt=""
                                className={styles.itemIcon}
                            />
                            <p className={styles.cartItemTitle}>{truncate(prod.title,maxItemTitleLength)}</p>
                            <p>${(prod.price * (cart[prod.id] ?? 0)).toFixed(2)}</p>
                            {
                                
                            }
                            <div ref={quantityRef} className={styles.quantity}>
                                <button type="button" onClick={() => decreaseItemQuantity(prod.id)} className={styles.quantityIncreaseDecrease} aria-label="Decrease quantity">
                                    -
                                </button>
                                <input
                                    className={styles.quantityInput}
                                    value={cart[prod.id]}
                                    onChange={(e) => validateItemQuantity(Number(e.target.value), prod.id, prod.stockQuantity)}
                                    type="number"
                                    min={1}
                                    max={prod.stockQuantity}
                                    aria-label="Quantity"
                                />
                                <button type="button" onClick={() => increaseItemQuantity(prod.id, prod.stockQuantity)} className={styles.quantityIncreaseDecrease} aria-label="Increase quantity"
                                    disabled={cart[prod.id] >= prod.stockQuantity}    
                                >
                                    +
                                </button>
                            </div>

                            <button type="button" className={styles.removeButton} aria-label={`Remove ${prod.title} from cart`} 
                                onClick={() => triggerRemoveFromCart(prod.id)}
                            >
                                <Image className={styles.removeIcon}
                                    src='/x_light.svg'
                                    height={32}
                                    width={32}
                                    alt=""
                                />
                            </button>
                        </div>
                        ) : null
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