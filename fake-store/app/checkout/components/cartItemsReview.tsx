'use client';

import styles from './CartItemsReview.module.css'
import { useCartDetails } from '@/app/context/cartContext';
import { useCart } from '@/app/context/MainContext';
import { useCheckout } from '@/app/context/checkoutContext';
import { truncate } from '@/app/context/MainContext';

export default function CartItemsReview() {

    const {cartItems, subTotalBill, loadingCartDetails} = useCartDetails();
    const {deliveryMethodId, deliveryOptions} = useCheckout();
    const {cart} = useCart();
    const maxItemTitleLength = 45;
    const deliveryMethod = deliveryOptions.find((option) => option.id === deliveryMethodId);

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
                                            <p>${prod.price}</p>
                                            <p>x{cart[prod.id]}</p>
                                            <p>${prod.price * cart[prod.id]}</p>
                                        </div>
                                    ))
                                }
                            </div>
                            <p>Subtotal: ${subTotalBill}</p>
                            <p>Delivery Method: {deliveryMethod?.label} ({deliveryMethod && deliveryMethod.cost > 0 ? `$${deliveryMethod.cost.toFixed(2)}` : 'Free'})</p>
                            <p>Total: ${deliveryMethod ? (subTotalBill + deliveryMethod.cost) : (subTotalBill)}</p>
                            </>
                    ) : (
                        <p className={styles.empty}>No items </p>
                    )}                    
                </div>

        </section>
    )
}