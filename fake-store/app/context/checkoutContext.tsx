'use client';

import { createContext, useContext, useEffect, useState, ReactNode, Dispatch, SetStateAction } from 'react';
import { useRouter } from 'next/navigation';
import { routes } from '@/app/utils/routes';
import { NewOrder } from '@/services/orderService';
import { type DeliveryMethod, getDeliveryMethods } from '@/services/deliveryService';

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

    name_on_card: string;
    card_type: string;
    card_number: string;
    expiry: string;
    cvv: string;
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
    deliveryMethods: DeliveryMethod[],                  // empty until loaded
    deliveryMethodId: string,
    setDeliveryMethodId: Dispatch<SetStateAction<string>>,
    deliveryMethod: DeliveryMethod | null,              // the selected one

    triggerPaymentSuccess: (orderId : string) => void,
}

const CheckoutContext = createContext<CheckoutState | null>(null);

export default function CheckoutProvider({children} : {children : ReactNode}) {
    const router = useRouter();

    const [loadPaymentProcess, setLoadPaymentProcess] = useState<boolean>(false);
    const [reviewConfirm, setReviewConfirm] = useState<boolean>(false);

    const [order, setOrder] = useState<NewOrder | null>(null);
    const [formInfo, setFormInfo] = useState<FormInformation | null>(null);

    const { cardTypes } = cardTypesData;

    const [deliveryMethods, setDeliveryMethods] = useState<DeliveryMethod[]>([]);
    const [deliveryMethodId, setDeliveryMethodId] = useState<string>('');
    const deliveryMethod = deliveryMethods.find((method) => method.id === deliveryMethodId) ?? null;

    useEffect(() => {
        let ignore = false;
        getDeliveryMethods().then((methods) => {
            if (ignore) return;
            setDeliveryMethods(methods);
            setDeliveryMethodId((current) => current || methods[0]?.id || '');   // preselect the first one
        });
        return () => { ignore = true; };
    }, []);

    const triggerPaymentSuccess = (orderId : string) => {
        router.push(routes.successOrder(orderId));
    }

    return (
        <CheckoutContext.Provider value={{
            loadPaymentProcess, setLoadPaymentProcess,
            reviewConfirm, setReviewConfirm,
            order, setOrder,
            formInfo, setFormInfo,
            cardTypes, deliveryMethods, deliveryMethodId, setDeliveryMethodId, deliveryMethod,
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
