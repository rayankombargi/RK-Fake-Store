'use client';

import styles from './CartItemsReview.module.css'
import { useCartDetails } from '@/app/context/cartContext';
import { useCart } from '@/app/context/MainContext';
import { useCheckout } from '@/app/context/checkoutContext';
import { truncate } from '@/app/context/MainContext';
import { discountedPrice } from '@/services/productService';

export default function CartItemsReview() {

    const {cartItems, subTotalBill, loadingCartDetails} = useCartDetails();
    const {deliveryMethod} = useCheckout();
    const {cart} = useCart();
    const maxItemTitleLength = 45;

    if (loadingCartDetails) {
        return (
            <section className={styles.cartItemsReview}>
                <div className={styles.cartItemsReviewContainer}>
                    <p className={styles.loading}>Loading...</p>
                </div>
            </section>
        )
    }
    return (
        <section className={styles.cartItemsReview}>

                <div className={styles.cartItemsReviewContainer}>
                   <p>Products Information</p> 
                    {
                        (cartItems.length > 0) ? (
                            <>
                            <div className={styles.cartItemList}>
                                {
                                    cartItems.map((prod, index) => (
                                        <div className={styles.cartItemRow} key={index}>
                                            <p className={styles.cartItemTitle}>{truncate(prod.title,maxItemTitleLength)}</p>
                                            <p>${discountedPrice(prod).toFixed(2)}</p>
                                            <p>x{cart[prod.id]}</p>
                                            <p>${(discountedPrice(prod) * cart[prod.id]).toFixed(2)}</p>
                                        </div>
                                    ))
                                }
                            </div>
                            <p>Subtotal: ${subTotalBill.toFixed(2)}</p>
                            <p>Delivery Method: {deliveryMethod?.label} ({deliveryMethod && deliveryMethod.cost > 0 ? `$${deliveryMethod.cost.toFixed(2)}` : 'Free'})</p>
                            <p>Total: ${deliveryMethod ? (subTotalBill + deliveryMethod.cost).toFixed(2) : (subTotalBill.toFixed(2))}</p>
                            </>
                    ) : (
                        <p className={styles.empty}>No items </p>
                    )}                    
                </div>

        </section>
    )
}