'use client';

import { createContext, useContext, useState, ReactNode, useEffect, useMemo } from "react";
import { useCart } from '@/app/context/MainContext';
import { getProductsFromCart, Product, discountedPrice } from '@/services/productService';

interface CartDetailsState {
  cartItems : Product[];
  subTotalBill : number;
  loadingCartDetails: boolean;
}

const CartDetailsContext = createContext<CartDetailsState | null>(null);

export default function CartDetailsProvider({children} : {children : ReactNode}) {
    const { cart, cartLoaded } = useCart();
    const [cartItems, setCartItems] = useState<Product[]>([]);
    const [loadingCartDetails, setLoadingCartDetails] = useState<boolean>(true);

    useEffect(() => {
        if (!cartLoaded) return;
        let cancelled = false;
        const loadCartItems = async () => {
            try {
                const data = await getProductsFromCart(cart);
                if (!cancelled) {
                    setCartItems(data ?? []);
                    console.log("loaded: ", cartItems)
                }
            } catch (e) {
                console.error("Couldn't fetch cart items: ", e);
                if (!cancelled) {
                    setCartItems([]);
                }
            } finally {
                if (!cancelled) {
                    setLoadingCartDetails(false);
                }
            }
        };

        void loadCartItems();
        return () => {
            cancelled = true;
        };
    }, [cart, cartLoaded]);

    const subTotalBill = useMemo(
        () => cartItems.reduce((sum, p) => sum + discountedPrice(p) * (cart[p.id] ?? 0), 0),
        [cartItems, cart]
    );

    return (
        <CartDetailsContext.Provider value={{cartItems, subTotalBill, loadingCartDetails}}>
        {children}
        </CartDetailsContext.Provider>
    )
}

export function useCartDetails() {
    const context = useContext(CartDetailsContext);
    if (!context) {
        throw new Error('useCartDetails must be used inside CartDetailsProvider')
    }
    return context;
}