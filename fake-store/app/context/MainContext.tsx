'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Product, getProducts } from "../services/productService";


interface ProductsState {
    products: Product[];
    loading: boolean;
}

interface cartState {
    cart: Record<number, number>;
    setCart: Function;    
}

const ProductsContext = createContext<ProductsState | null>(null);
const CartContext = createContext<cartState | null>(null);


export function MainProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [cart, setCart]  = useState<Record<number, number>>({});
    const [cartLoaded, setCartLoaded] = useState(false)

    useEffect(() => {
        getProducts().then(setProducts).finally(() => setLoading(false));
    }, []);
    useEffect(() => {
        try {
            const raw : string | null = localStorage.getItem('cart');
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
                    setCart(parsed as Record<number, number>);
                }
            }
        } catch{}
        setCartLoaded(true);
    }, [])

    useEffect(() => {
        if (!cartLoaded) return;
        try {
            localStorage.setItem("cart", JSON.stringify(cart));
        } catch{}
    }, [cart, cartLoaded])

    return (
        <ProductsContext.Provider value={{ products, loading }}>
        <CartContext.Provider value={{cart, setCart}}>
            {children}
        </CartContext.Provider>
        </ProductsContext.Provider>
    );
}

export function useProducts() {
    const context = useContext(ProductsContext);
    if (!context) throw new Error('useProducts must be used inside MainProvider');
    return context;
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart must be used inside MainProvider');
    return context;
}

const maxLen = 65;

export function truncate(str : string, maxLen : number) {
    if (str.length <= maxLen) return str;
    const cut = str.slice(0, maxLen);
    const lastSpace = cut.lastIndexOf(' ');
    return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut) + '...';
}

