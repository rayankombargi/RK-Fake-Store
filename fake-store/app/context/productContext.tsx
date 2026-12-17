'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import {Product, getSingleProduct } from "../../services/productService";
interface ProductState {
    product: Product | null;
    loading: boolean;
    refreshProduct: () => Promise<void>;    // refetches without showing the loading state
}

const ProductContext = createContext<ProductState | null>(null);

export default function ProductProvider({children, productId} : {children : ReactNode, productId : number}) {
    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        getSingleProduct(productId).then(setProduct).finally(() =>
            setLoading(false)
        )
    }, [productId])

    const refreshProduct = async () => {
        const updated = await getSingleProduct(productId);
        if (updated) setProduct(updated);
    }

    return (
        <ProductContext.Provider value={{product, loading, refreshProduct}}>
            {children}
        </ProductContext.Provider>
    )
}

export function useProduct() {
    const context = useContext(ProductContext);
    if (!context) throw new Error('useProduct must be used inside ProductProvider');
    return context;
}
