'use client';

import { createContext, useContext, useState, ReactNode } from "react";

export interface FiltersState {
    sortOrder: string,
    selectedCategory: string,
    minPrice: number | null,
    maxPrice: number | null,
    itemsPerPage: number,
    setSortOrder: Function,
    setSelectedCategory: Function,
    setItemsPerPage: Function,
    setMinPrice: Function,
    setMaxPrice: Function
}

const FiltersContext = createContext<FiltersState | null>(null);

export default function DiscoverProvider({children} : {children : ReactNode}) {
    const [sortOrder, setSortOrder] = useState('most_relevent');
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [minPrice, setMinPrice] = useState<number | null>(null);
    const [maxPrice, setMaxPrice] = useState<number | null>(null);
    const [itemsPerPage, setItemsPerPage] = useState(20);

    return (
        <FiltersContext.Provider value={{sortOrder, selectedCategory, minPrice, maxPrice, itemsPerPage, setSortOrder, setSelectedCategory, setItemsPerPage, setMinPrice, setMaxPrice}}>
            {children}
        </FiltersContext.Provider>
    )
}

export function useProductFilters() {
    const context = useContext(FiltersContext);
    if (!context) {
        throw ('useProductFilters must be used inside of DiscoverProvider');
    }
    return context
}
