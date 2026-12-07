'use client';

import styles from './Filters.module.css'
import { memo, useEffect, useState } from 'react';
import filtersContent from '../../data/filtersData.json'
import {Category, getCategories, getCategory} from '@/services/categoryService'
import {routes, toCategory} from '@/app/utils/routes'
import { useProductFilters } from '../../context/productsContext';
import { useSearchParams, useRouter } from 'next/navigation';

export interface sortByInstance {
    id: string,
    label: string,
    value: string
}

export default memo(function Filter() {
    
    const router = useRouter();
    const [menuOpen, setMenuOpen] = useState(false);

    const { sortOrder, itemsPerPage, setSortOrder, setItemsPerPage, categories, setCategories} = useProductFilters();
    const { minPrice, maxPrice, setMinPrice, setMaxPrice } = useProductFilters();
    const { sortBys } : {sortBys : sortByInstance[]} = filtersContent;

    const searchParams = useSearchParams();
    const searchQuery = searchParams.get("search"); 
    const selectedCategory = searchParams.get("category")
    const category = toCategory(String(selectedCategory)) ?? 'all';

    const triggerFilterReload = (cat : string) => {
        router.push(routes.productsFilter(cat, searchQuery));
    }
    useEffect(() => {
        console.log("Render Discover Filter");
    }, [])

    return (
        <>
            {
                (searchQuery && searchQuery != '' ) && (
                    <div>
                        <h2 className={styles.searchResult}>Search Results for: {searchQuery}</h2>
                    </div>
                )
            }
            <div className={styles.filterContainer}>
            <button
                type='button'
                className={styles.filterToggle}
                aria-expanded={menuOpen}
                aria-controls='filter-list'
                onClick={() => setMenuOpen((open) => !open)}
            >
                Filters <span className={`${styles.filterToggleArrow} ${menuOpen ? styles.filterToggleArrowOpen : ''}`}>&#9662;</span>
            </button>
            <div id='filter-list' className={`${styles.filterList} ${menuOpen ? styles.filterListOpen : ''}`}>
                <label>Sort by:
                    <select className={styles.filterSelector} defaultValue={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                        {
                            sortBys.map((sort) => (
                            <option value={sort.value} key={sort.id}>{sort.label}</option>  
                            ))
                        }
                    </select>    
                </label>

                <label>Category: 
                    <select className={styles.filterSelector} defaultValue={category} onChange={(e) => triggerFilterReload(e.target.value)}>
                        <option value={'all'}>All</option>  
                        {
                            categories?.map((cat) => (
                                <option value={cat.value} key={cat.id}>{cat.label}</option>  
                            ))
                        }
                    </select>
                </label>

                <label>Items per page:
                    <select className={styles.filterSelector} defaultValue={itemsPerPage} onChange={(e) => setItemsPerPage(Number(e.target.value))}>
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={15}>15</option>
                        <option value={20}>20</option>
                    </select>        
                </label>

                <label >Min Price: 
                    <input className={styles.filterSelector} placeholder='e.g. 0' 
                        onChange={(e) => {e.target.value === '' ? setMinPrice(null) : setMinPrice(Number(e.target.value))}}
                    ></input>                    
                </label>

                <label>Max Price: 
                    <input className={styles.filterSelector} placeholder='e.g. 9999'
                        onChange={(e) => {e.target.value === '' ? setMaxPrice(null) : setMaxPrice(Number(e.target.value))}}
                    ></input>
                </label>
            </div>
            </div>
        </>
    )
})

