'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Product, getProducts } from "../services/productService";


interface ProductsState {
    products: Product[];
    loading: boolean;
}

const ProductsContext = createContext<ProductsState | null>(null);

export function MainProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getProducts().then(setProducts).finally(() => setLoading(false));
    }, []);

    return (
        <ProductsContext.Provider value={{ products, loading }}>
            {children}
        </ProductsContext.Provider>
    );
}

export function useProducts() {
    const context = useContext(ProductsContext);
    if (!context) throw new Error('useProducts must be used inside MainProvider');
    return context;
}

const maxLen = 65;

export function truncate(str : string, maxLen : number) {
    if (str.length <= maxLen) return str;
    const cut = str.slice(0, maxLen);
    const lastSpace = cut.lastIndexOf(' ');
    return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut) + '...';
}