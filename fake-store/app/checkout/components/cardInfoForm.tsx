'use client';

import styles from './CardInfoForm.module.css'
import { useState } from 'react';
import { NewOrder } from '@/services/orderService';
import { useCart } from '@/app/context/MainContext';
import { useUser } from '@/app/context/MainContext';
import { useCartDetails } from '@/app/context/cartContext';
import { useCheckout } from '@/app/context/checkoutContext';
import type { FormInformation } from '@/app/context/checkoutContext';


export default function CardInfoForm() {
    const {setOrder, setFormInfo, setReviewConfirm, cardTypes, deliveryOptions, deliveryMethodId, setDeliveryMethodId} = useCheckout();
    const [cardTypeId, setCardTypeId] = useState(cardTypes[0].id);
    const cardType = cardTypes.find((type) => type.id === cardTypeId) ?? cardTypes[0];
    const maxCardLength = Math.max(...cardType.cardLengths);
    
    const {cart } = useCart();
    const {cartItems, subTotalBill} = useCartDetails();
    const {currentUser} = useUser();

    function handleSubmit(e : any) {
        e.preventDefault();
        try {
            const form = e.target;
            const formData = new FormData(form);

            // formData.get() is string | File | null, so check it against the real options
            const deliveryValue = formData.get('delivery-method');
            const deliveryOption = deliveryOptions.find((option) => option.id === deliveryValue);
            if (!deliveryOption) {
                console.error('Invalid delivery method: ', deliveryValue);
                return;
            }

            const deliveryMethod = deliveryOptions.find((option) => option.id === deliveryMethodId);
            const total : number = deliveryMethod ? (subTotalBill + deliveryMethod.cost) : (subTotalBill);

            const cardDetails : FormInformation = {
                first_name: String(formData.get('first-name')),
                last_name: String(formData.get('last-name')),
                email: String(formData.get('email')),
                phone_number: String(formData.get('phone-number')),

                street_address: String(formData.get('street-address')),
                city: String(formData.get('city')),
                state_province: String(formData.get('state-province')),
                zip_code: String(formData.get('zip-code')),

                delivery_method: deliveryOption.id,

                name_on_card: String(formData.get('name-on-card')),
                card_type: String(formData.get('card-type')),
                card_number: String(formData.get('card-info')),
                expiry: String(formData.get('expiry')),
                cvv: String(formData.get('cvv')),
            }


            const order : NewOrder = {
                userId: currentUser?.sub || null,
                customerFirstName: cardDetails.first_name,
                customerLastName: cardDetails.last_name,
                customerEmail: cardDetails.email,
                customerPhone: cardDetails.phone_number,
                billingStreet: cardDetails.street_address,
                billingCity: cardDetails.city,
                billingState: cardDetails.state_province,
                billingZip: cardDetails.zip_code,
                paymentBrand: cardDetails.card_type,
                paymentLast4: cardDetails.card_number.slice(-4),
                items: cartItems.map((p) => ({ id: 0, orderId: '', productId: p.id, title: p.title, price: p.price, quantity: cart[p.id] })),
                subtotal: subTotalBill,
                deliveryCost: deliveryMethod?.cost ?? 0,
                total: total,
                deliveryMethodId: deliveryMethod?.id || "pickup",
                deliveryMethod: deliveryMethod?.label || "Store Pickup",
            }
            setOrder(order);
            setFormInfo(cardDetails);
            setReviewConfirm(true);


        } catch(err) {
            console.error("Error Creating Order: ", err)
        }
    }

    
    return (
        <section className={styles.cardInfoForm}>
            <form onSubmit={handleSubmit}>
                <div className={styles.formDetailsContainer}>
                    <p>Cardholder Information</p>
                    <div className={styles.inLineDetails}>
                        <div className={styles.formInputDetail}>
                            <label>First Name</label>
                            <input name='first-name' required autoComplete='given-name'/>
                        </div>
                        <div className={styles.formInputDetail}>
                            <label>Last Name</label>
                            <input name='last-name' required autoComplete='family-name'/>
                        </div>
                    </div>
                    <div className={styles.formInputDetail}>
                        <label>Email Address</label>
                        <input name='email' type='email' required autoComplete='email'/>
                    </div>
                    <div className={styles.formInputDetail}>
                        <label>Phone Number</label>
                        <input name='phone-number' type='tel' required autoComplete='tel' pattern='[0-9 +\-]{7,20}'/>
                    </div>
                </div>

                <div className={styles.formDetailsContainer}>
                    <p>Billing Address</p>
                    <div className={styles.formInputDetail}>
                        <label>Street Address</label>
                        <input name='street-address' required autoComplete='street-address'/>
                    </div>
                    <div className={styles.inLineDetails}>
                        <div className={styles.formInputDetail}>
                            <label>City</label>
                            <input name='city' required autoComplete='address-level2'/>
                        </div>
                        <div className={styles.formInputDetail}>
                            <label>State/Province</label>
                            <input name='state-province' required autoComplete='address-level1'/>
                        </div>
                        <div className={styles.formInputDetail}>
                            <label>ZIP/Postal Code</label>
                            <input name='zip-code' required autoComplete='postal-code'/>
                        </div>
                    </div>                    
                </div>

                <div className={styles.formDetailsContainer}>
                    <p>Delivery Method</p>
                    <div className={styles.deliveryOptions} role='radiogroup' aria-label='Delivery method'>
                        {deliveryOptions.map((option) => (
                            <label className={styles.deliveryOption} key={option.id}>
                                <input type='radio' name='delivery-method' value={option.id}
                                    checked={deliveryMethodId === option.id}
                                    onChange={() => setDeliveryMethodId(option.id)}
                                />
                                <span className={styles.deliveryInfo}>
                                    <span className={styles.deliveryLabel}>{option.label}</span>
                                    <span className={styles.deliveryDescription}>{option.description}</span>
                                </span>
                                <span className={styles.deliveryCost}>
                                    {option.cost > 0 ? `$${option.cost.toFixed(2)}` : 'Free'}
                                </span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className={styles.formDetailsContainer}>
                    <p>Credit Card Information</p>
                    <div className={styles.formInputDetail}>
                        <label>Name on Card</label>
                        <input name='name-on-card' autoComplete='cc-name' required/>
                    </div>
                    <div className={styles.formInputDetail}>
                        <label>Card Type</label>
                        <select name='card-type' value={cardTypeId} onChange={(e) => setCardTypeId(e.target.value)}>
                            {cardTypes.map((type) => (
                                <option value={type.id} key={type.id}>{type.label}</option>
                            ))}
                        </select>
                    </div>
                    <div className={styles.formInputDetail}>
                        <label>Card Number</label>
                        <input name='card-info' type='text' inputMode='numeric' autoComplete='cc-number'
                            required pattern='[0-9]+'
                            minLength={Math.min(...cardType.cardLengths)} maxLength={maxCardLength}
                            placeholder={'•'.repeat(maxCardLength)}
                        />
                    </div>
                    <div className={styles.inLineDetails}>
                        <div className={styles.formInputDetail}>
                            <label>Expiry Date</label>
                            <input name='expiry' type='text' inputMode='numeric' autoComplete='cc-exp'
                                required pattern='(0[1-9]|1[0-2])/[0-9]{2}'
                                minLength={5} maxLength={5} placeholder='MM/YY'
                            />
                        </div>
                        <div className={styles.formInputDetail}>
                            <label>CVV</label>
                            <input name='cvv' type='text' inputMode='numeric' autoComplete='cc-csc'
                                required pattern='[0-9]+'
                                minLength={cardType.cvcLength} maxLength={cardType.cvcLength}
                                placeholder={'•'.repeat(cardType.cvcLength)}
                            />
                        </div>
                    </div>
                </div>

                <button type='submit' className={styles.PayButton}>Pay Now</button>
            </form>
        </section>
    )
}