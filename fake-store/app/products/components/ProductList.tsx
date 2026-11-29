'use client';

import styles from './ProductList.module.css'
import { memo, useEffect, useState, useMemo, useRef, RefObject } from 'react'
import ProductCard from './ProductCard';
import { useProducts } from '@/app/context/MainContext';
import { useProductFilters } from '../../context/productsContext';
import { useSearchParams } from 'next/navigation';
import ProductCardEmpty from './ProductCardEmpty';
import { toCategory } from '@/app/utils/routes';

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
    const {products, loading} = useProducts();
    const {sortOrder, itemsPerPage, minPrice, maxPrice} = useProductFilters();
    const searchParams = useSearchParams();
    const searchQuery = searchParams.get("search");
    const categoryParam = searchParams.get("category");
    const category = toCategory(String(categoryParam)) ?? 'all'

    const filtered = useMemo(() => {
        let list = [...products];

        if (category != 'all') {
            list = list.filter(p => p.category === category);
        }
        if (searchQuery && searchQuery != "") {
            list = list.filter(p => p.title.toLowerCase().includes(searchQuery.toString().toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toString().toLowerCase()))
        }

        if (sortOrder === 'most_expensive') {
            list.sort((a, b) => b.price - a.price);
        }
        if (sortOrder === 'least_expensive') {
            list.sort((a, b) => a.price - b.price);
        }
        if (sortOrder === 'alphabetical_ascending') {
            list.sort((a, b) => a.title.localeCompare(b.title));
        }
        if (sortOrder === 'alphabetical_descending') {
            list.sort((a, b) => b.title.localeCompare(a.title));
        }

  
        if (minPrice || maxPrice) {
            minPrice && (
                list = list.filter(p => p.price >= minPrice)
            )
            maxPrice && (
                list = list.filter(p => p.price <= maxPrice)
            )
        }
        return list;
    }, [products, sortOrder, category, searchQuery, minPrice, maxPrice])

    const lastPage = useMemo(() => {
        return Math.max(1, Math.ceil(filtered.length/itemsPerPage));
    }, [filtered, itemsPerPage]);
    const [currPage, setCurrPage] = useState(Math.min(1,lastPage));

    const visible = useMemo(() => {
        let nextPage = Math.min(currPage,lastPage);
        let list = [...filtered];
        list = list.slice((currPage - 1) * itemsPerPage, (nextPage) * itemsPerPage);
        return list;
    }, [filtered, currPage, lastPage, itemsPerPage])


    useEffect(() => {
        console.log("Filters in ProductList: ", sortOrder, category, itemsPerPage, minPrice, maxPrice);
        setCurrPage(1);
    }, [sortOrder, category, itemsPerPage, minPrice, maxPrice, setCurrPage])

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
                visible.length > 0 ? (
                    <>
                    <ProdListNav currPage={currPage} setCurrPage={setCurrPage} lastPage={lastPage}/>
                    <div className={styles.productsContainer}>
                        {visible.map((prod) => (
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