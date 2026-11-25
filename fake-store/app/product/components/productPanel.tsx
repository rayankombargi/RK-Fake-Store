'use client';
import styles from './productPanel.module.css'
import { memo, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getSingleProduct } from "@/app/lib/productsApi";
import { Product } from "@/app/lib/productsApi";

export default memo(function ProductPanel() {
    const searchParams = useSearchParams();
    const productId = Number(searchParams.get("productId"));
    const [loading, setLoading] = useState(true);
    const [product, setProduct] = useState<Product | null>(null);
    useEffect(() => {
        getSingleProduct(productId).then(setProduct).finally(() => {
            setLoading(false);
        })
    },[])

    return (
        <>
            {
                loading ? (
                    <p>Loading...</p>
                ) : (
                    <div className={styles.productPanel}>
                        <img
                            src={product?.image}
                            width={32}
                            height={32}
                            alt=''
                        />
                        <h1>{product?.title}</h1>
                        <h2>{product?.category}</h2>
                        <h3>{product?.description}</h3>
                    </div>
                )
            }
        </>

    )
})