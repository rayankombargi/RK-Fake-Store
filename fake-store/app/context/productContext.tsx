'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import {Product, getSingleProduct } from "../services/productService";
import { useSearchParams } from "next/navigation";
interface ProductState {
    product: Product | null;
    loading: boolean;
}

const ProductContext = createContext<ProductState | null>(null);

export default function ProductProvider({children} : {children : ReactNode}) {
    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true);
    const searchParams = useSearchParams();
    const productId = Number(searchParams.get('productId'))

    useEffect(() => {
        setLoading(true);
        getSingleProduct(productId).then(setProduct).finally(() =>
            setLoading(false)
        )
    }, [productId])
    return (
        <ProductContext.Provider value={{product, loading}}>
            {children}
        </ProductContext.Provider>
    )
}

export function useProduct() {
    const context = useContext(ProductContext);
    if (!context) throw new Error('useProduct must be used inside ProductProvider');
    return context;
}
