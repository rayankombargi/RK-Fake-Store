'use client';

import { createContext, useContext, useState, ReactNode, Dispatch, SetStateAction } from 'react';
import { useRouter } from 'next/navigation';
import { routes } from '@/app/utils/routes';
import { NewOrder } from '@/services/orderService';

import cardTypesData from '@/app/data/cardTypesData.json'

export interface FormInformation {
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string;

    street_address: string;
    city: string;
    state_province: string;
    zip_code: string;

    delivery_method: string;

    name_on_card: string;
    card_type: string;
    card_number: string;
    expiry: string;
    cvv: string;
}

export interface DeliveryOption {
    id: string;
    label: string;
    description: string;
    cost: number;
}


export interface CardType {
    id: string;
    label: string;
    startsWith: string[];
    cardLengths: number[];
    cvcLength: number;
}

export interface CheckoutState {
    loadPaymentProcess: boolean,
    setLoadPaymentProcess: Dispatch<SetStateAction<boolean>>,
    reviewConfirm: boolean,
    setReviewConfirm: Dispatch<SetStateAction<boolean>>,

    order: NewOrder | null,
    setOrder: Dispatch<SetStateAction<NewOrder | null>>,
    formInfo: FormInformation | null,
    setFormInfo: Dispatch<SetStateAction<FormInformation | null>>,

    cardTypes: CardType[],
    deliveryOptions: DeliveryOption[],
    deliveryMethodId: string,
    setDeliveryMethodId: Dispatch<SetStateAction<string>>,

    triggerPaymentSuccess: (orderId : string) => void,
}

const CheckoutContext = createContext<CheckoutState | null>(null);

export default function CheckoutProvider({children} : {children : ReactNode}) {
    const router = useRouter();

    const [loadPaymentProcess, setLoadPaymentProcess] = useState<boolean>(false);
    const [reviewConfirm, setReviewConfirm] = useState<boolean>(false);

    const [order, setOrder] = useState<NewOrder | null>(null);
    const [formInfo, setFormInfo] = useState<FormInformation | null>(null);

    const { cardTypes, deliveryOptions } = cardTypesData;
    const [deliveryMethodId, setDeliveryMethodId] = useState<string>(deliveryOptions[0].id);

    const triggerPaymentSuccess = (orderId : string) => {
        router.push(routes.successOrder(orderId));
    }

    return (
        <CheckoutContext.Provider value={{
            loadPaymentProcess, setLoadPaymentProcess,
            reviewConfirm, setReviewConfirm,
            order, setOrder,
            formInfo, setFormInfo,
            cardTypes, deliveryOptions, deliveryMethodId, setDeliveryMethodId,
            triggerPaymentSuccess,
        }}>
            {children}
        </CheckoutContext.Provider>
    )
}

export function useCheckout() {
    const context = useContext(CheckoutContext);
    if (!context) {
        throw new Error('useCheckout must be used inside CheckoutProvider')
    }
    return context;
}
