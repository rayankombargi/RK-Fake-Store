'use client';

import styles from './Search.module.css'
import Image from 'next/image';
import { memo, useMemo, useState, useEffect, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation';
import { routes, toCategory } from '@/app/utils/routes';
import { useProducts } from '../context/MainContext';
import { getFilteredProductSearchResults } from '@/services/productService';
import { truncate } from '../context/MainContext';
import {} from '@/services/productService'

export function SearchSuggestions({searchQuery, showSuggestions, setShowSuggestions} : {searchQuery : string, showSuggestions : boolean, setShowSuggestions : Function}) {
    const {productsSearch, setProductsSearch} = useProducts();
    const maxTitleLen = 35;
    
    const suggsRef = useRef<HTMLDivElement | null>(null);
    const hideSuggs = (event : MouseEvent) => {
        if (suggsRef.current && !event.composedPath().includes(suggsRef.current)) {
            setShowSuggestions(false);
        }
    }
    useEffect(() => {
        document.body.addEventListener('click', hideSuggs)
        return () => {
            document.body.removeEventListener('click', hideSuggs)
        }
    },[])

    useEffect(() => {
        getFilteredProductSearchResults(searchQuery).then(setProductsSearch)
        console.log(productsSearch)
    }, [searchQuery])

    const router = useRouter();
    const navToProduct = (key : number) => {
        router.push(routes.product(key));
    }
    return (
        <>
        {
            (productsSearch.length > 0 && showSuggestions) && (
                <div ref={suggsRef} className={styles.searchSuggestions}>
                    {
                        productsSearch.map((p) => (
                            <div key={p.id} className={styles.suggRow} onClick={() => navToProduct(p.id)}>
                                <img
                                    src={p.image}
                                    width={8}
                                    height={8}
                                    sizes=''
                                    alt=""
                                    className={styles.suggImage}
                                />
                                <p className={styles.suggTitle}>{truncate(p.title,maxTitleLen)}</p>
                                <p className={styles.suggPrice}>${p.price}</p>
                            </div>
                        ))
                    }
                </div>
            )
        }
        </>

    )
}

export default memo(function Search() {
    const [currentQuery, setCurrQuery] = useState<string | null>(null);
    const searchParams = useSearchParams();
    const category = toCategory(searchParams.get("category")) ?? "all";
    const router = useRouter();
    const [showSuggestions, setShowSuggestions] = useState(true);

    const triggerSearch = () => {
        currentQuery ? (
            //router.push(routes.search(encodeURIComponent(currentQuery ?? '')))
            router.push(routes.productsFilter(category, encodeURIComponent(currentQuery ?? '')))
        ) : (
            router.push(routes.products)
        )
    }

    const keyTriggerSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key == "Enter") {
            triggerSearch();
        }
    }

    const clearSearch = () => {
        setCurrQuery(null);
    }
    return (
        <div className={styles.Search}>
            <div className={styles.searchInputSubmit}>
                <div className={styles.searchInputWrapper}>
                    <button
                        onClick={() => {triggerSearch(); setShowSuggestions(false)}}
                        className={styles.searchButton}
                    >
                        <Image
                            src='/search_light.svg'
                            height={16}
                            width={16}
                            alt="search"
                        ></Image>
                    </button>
                    <input className={styles.searchBar} placeholder='search for product...' value={currentQuery ?? ''}
                        onChange={(e) => {setCurrQuery(e.target.value)}}
                        onKeyDown={(e) => keyTriggerSearch(e)}
                        onClick={() => setShowSuggestions(true)}
                    >
                    </input>
                    {currentQuery && (<button
                        id='clear-search'
                        onClick={() => {clearSearch(); setShowSuggestions(false)}}
                        className={styles.clearButton}
                    >
                        <Image
                            src='/x_dark.svg'
                            height={16}
                            width={16}
                            alt="search"
                        ></Image>
                    </button>
                    )}
                </div>
            </div>
            {currentQuery && <SearchSuggestions searchQuery={currentQuery} showSuggestions={showSuggestions} setShowSuggestions={setShowSuggestions}/>}
        </div>
    )
})