'use client';

import { useEffect } from 'react';
import styles from './CheckoutReview.module.css'
import { Order, createOrder } from '@/services/orderService';
import { useUser } from '@/app/context/MainContext';
import { useCart } from '@/app/context/MainContext';
import { useCheckout } from '@/app/context/checkoutContext';
import type { FormInformation } from '@/app/context/checkoutContext';


export default function CheckoutReview() {
    const { setCart } = useCart();
    const { currentUser } = useUser();
    const {order, formInfo, cardTypes, deliveryMethods, setLoadPaymentProcess, setReviewConfirm, triggerPaymentSuccess} = useCheckout();


    const onCancel = () => {
        setReviewConfirm(false);
    }
    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const closeOnEscape = (e : KeyboardEvent) => {
            if (e.key === 'Escape') onCancel?.();
        };
        document.addEventListener('keydown', closeOnEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', closeOnEscape);
        }
    }, [onCancel]);

    const triggerConfirm = async () => {
        try {
            if (order && formInfo) {
                setLoadPaymentProcess(true)
                const response = await createOrder(order);
                setLoadPaymentProcess(false)
                if (response) {
                    setCart({});
                    triggerPaymentSuccess(response);
                }
            }
        } catch (error) {
            console.error("Error initiating transaction and order: ", error);
        }
    }

    if (!order) return null;

    const cardLabel = cardTypes.find((type) => type.id === order.paymentBrand)?.label ?? order.paymentBrand;
    const orderDelivery = deliveryMethods.find((method) => method.id === order.deliveryMethodId);
    const deliveryCost = orderDelivery?.cost ?? 0;
    const total = order.subtotal + deliveryCost;

    return (
        <div className={styles.overlay} role='dialog' aria-modal='true' aria-labelledby='review-title'
            onClick={() => onCancel?.()}
        >
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <div className={styles.header}>
                    <h2 id='review-title' className={styles.title}>Review your order</h2>
                    <p className={styles.subtitle}>Check everything below before you confirm the payment.</p>
                </div>

                <div className={styles.body}>
                    <div className={styles.infoGrid}>
                        <section className={styles.section}>
                            <h3 className={styles.sectionTitle}>Customer</h3>
                            <p>{order.customerFirstName} {order.customerLastName}</p>
                            <p>{order.customerEmail}</p>
                            <p>{order.customerPhone}</p>
                        </section>

                        <section className={styles.section}>
                            <h3 className={styles.sectionTitle}>Billing Address</h3>
                            <p>{order.billingStreet}</p>
                            <p>{order.billingCity}, {order.billingState}</p>
                            <p>{order.billingZip}</p>
                        </section>

                        <section className={styles.section}>
                            <h3 className={styles.sectionTitle}>Payment</h3>
                            <p>{cardLabel}</p>
                            <p className={styles.cardNumber}>&bull;&bull;&bull;&bull; {order.paymentLast4}</p>
                        </section>
                    </div>
                    <section  className={styles.section}>
                        <h3 className={styles.sectionTitle}>Delivery Method</h3>
                        <p>{orderDelivery?.label}</p>
                        <p>{deliveryCost === 0 ? 'FREE' : `$${deliveryCost.toFixed(2)}`}</p>

                    </section>
                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Items</h3>
                        <ul className={styles.itemList}>
                            {order.items.map((item) => (
                                <li className={styles.itemRow} key={item.productId}>
                                    <span className={styles.itemTitle}>{item.title}</span>
                                    <span className={styles.itemQuantity}>x{item.quantity}</span>
                                    <span className={styles.itemTotal}>${(item.price * item.quantity).toFixed(2)}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <p className={styles.total}>
                        <span>Subtotal</span>
                        <span>${order.subtotal.toFixed(2)}</span>
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </p>
                </div>

                <div className={styles.footer}>
                    <button type='button' className={styles.cancelButton} onClick={() => onCancel?.()}>
                        Edit details
                    </button>
                    <button type='button' className={styles.confirmButton} onClick={triggerConfirm}>
                        Confirm &amp; Pay ${total.toFixed(2)}
                    </button>
                </div>
            </div>
        </div>
    )
}
