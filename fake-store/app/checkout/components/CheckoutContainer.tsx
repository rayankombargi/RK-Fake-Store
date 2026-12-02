'use client';
import styles from './CheckoutContainer.module.css'
import CardInfoForm from './cardInfoForm'
import CartItemsReview from './cartItemsReview'
import CheckoutReview from './CheckoutReview';
import Processing from './Processing';

import { useCartDetails } from '@/app/context/cartContext';
import CheckoutProvider, { useCheckout } from '@/app/context/checkoutContext';

// Reads the shared checkout state, so it has to live inside the provider
function CheckoutContent() {
    const {cartItems, loadingCartDetails} = useCartDetails();
    const {reviewConfirm, loadPaymentProcess} = useCheckout();

    if (loadingCartDetails) {
        return (
            <div className={styles.checkoutContainer}>
                <p className={styles.loading}>Loading...</p>
            </div>
        )
    }
    return (
        <>
        {
            (cartItems.length > 0) ? (
                <>
                <div className={styles.checkoutContainer}>
                    <CardInfoForm/>
                    <CartItemsReview />
                </div>
                {
                    reviewConfirm && (
                        <CheckoutReview />
                    )
                }
                {
                    loadPaymentProcess && (
                        <Processing/>
                    )
                }
                </>
            ) : (
                <div className={styles.checkoutContainer}>
                    <p className={styles.empty}>Cart is empty.</p>
                </div>
            )
        }
        </>
    )
}

export default function CheckoutContainer() {
    return (
        <CheckoutProvider>
            <CheckoutContent />
        </CheckoutProvider>
    )
}
