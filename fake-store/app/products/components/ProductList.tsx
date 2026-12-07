'use client';

import styles from './ProductList.module.css'
import { memo, useEffect, useState, useMemo, useRef, RefObject } from 'react'
import ProductCard from './ProductCard';
import { useProducts } from '@/app/context/MainContext';
import { useProductFilters } from '../../context/productsContext';
import { useSearchParams } from 'next/navigation';
import ProductCardEmpty from './ProductCardEmpty';
import { toCategory } from '@/app/utils/routes';
import { getCategory } from '@/services/categoryService';
import { getFilteredProducts } from '@/services/productService';

function ProdListNav({currPage, setCurrPage, lastPage} : {currPage : number, setCurrPage : Function, lastPage : number}) {
    
    const nextPage = () => {
        setCurrPage(Math.min(currPage + 1, lastPage));
    }
    const prevPage = () => {
        setCurrPage(Math.max(currPage - 1, 1));  
    }
    const first = () => {
        setCurrPage(1);
    }
    const last = () => {
        setCurrPage(lastPage);
    }
    
    return (
        <div className={styles.prodListNav}>
            <button className={styles.navButton} onClick={first}>
                first
            </button>
            <button className={styles.navButton} onClick={prevPage}>
                prev
            </button>
            <label className={styles.pageLabel}>
                {currPage} / {lastPage}
            </label>
            <button className={styles.navButton} onClick={nextPage}>
                next
            </button>
            <button className={styles.navButton} onClick={last}>
                last
            </button>
        </div>
    )
}
    
export default memo(function ProductList() {
    const {products, setProducts} = useProducts();
    const [loading, setLoading] = useState(true);   // true only until the first response arrives
    const {sortOrder, itemsPerPage, minPrice, maxPrice} = useProductFilters();
    const searchParams = useSearchParams();
    const categoryParam = searchParams.get("category");
    const category = toCategory(String(categoryParam)) ?? 'all'

    const [total, setTotal] = useState(0);
    const lastPage = Math.max(1, Math.ceil(total/itemsPerPage));

    const [currPage, setCurrPage] = useState(Math.min(1,lastPage));

    const [prevKey, setPrevKey] = useState<string | null>();

    useEffect(() => {
        const filterKey = `${sortOrder}|${category}|${itemsPerPage}|${minPrice}|${maxPrice}`;
        setPrevKey(filterKey);
        if (filterKey !== prevKey) {
            setPrevKey(filterKey);
            setCurrPage(1);
        }    
    }, [])

    useEffect(() => {
        let ignore = false;
        console.log("Filters in ProductList: ", sortOrder, category, itemsPerPage, minPrice, maxPrice);
        getFilteredProducts({
            sortOrder: sortOrder, 
            cat: category === 'all' ? undefined : category,
            currentPage: currPage, 
            itemsPerPage: itemsPerPage, 
            minPrice: minPrice ?? undefined, 
            maxPrice: maxPrice ?? undefined,
        })
        .then((result) => {if (!ignore) {
            setProducts(result.items);
            setTotal(result.total);
            setLoading(false);
        }})

        return () => {
            ignore = true;
        };
    }, [sortOrder, category, itemsPerPage, minPrice, maxPrice, currPage, setProducts])

    if (loading) {
        // return (
        //     <p>Loading...</p>
        // )
        return (
            <div className={styles.productList}>
                <div className={styles.productsContainer}>
                    {Array.from({ length: itemsPerPage }).map((_, i) => (
                        <ProductCardEmpty key={i}/>
                    ))}
                </div>
            </div>
        )
    }
    return (
        <div className={styles.productList}>
            {
                products.length > 0 ? (
                    <>
                    <ProdListNav currPage={currPage} setCurrPage={setCurrPage} lastPage={lastPage}/>
                    <div className={styles.productsContainer}>
                        {products.map((prod) => (
                            <ProductCard product={prod} key={prod.id}/>
                            ))
                        }
                    </div>
                    <ProdListNav currPage={currPage} setCurrPage={setCurrPage} lastPage={lastPage}/>
                    </>
                ) : (
                    <div>
                        <p className={styles.empty}>Couldn't find what you're looking for</p>
                    </div>
                )
            }               
        </div>
    )
})