'use client';

import { createContext, useContext, useState, ReactNode, Dispatch } from "react";
import { SetStateAction } from "react";

export interface FiltersState {
    sortOrder: string,
    minPrice: number | null,
    maxPrice: number | null,
    itemsPerPage: number,
    setSortOrder: Function,
    setItemsPerPage: Function,
    setMinPrice: Dispatch<SetStateAction<number | null>>,
    setMaxPrice: Dispatch<SetStateAction<number | null>>
}

const FiltersContext = createContext<FiltersState | null>(null);

export default function ProductsProvider({children} : {children : ReactNode}) {
    const [sortOrder, setSortOrder] = useState('most_relevent');
    const [minPrice, setMinPrice] = useState<number | null>(null);
    const [maxPrice, setMaxPrice] = useState<number | null>(null);
    const [itemsPerPage, setItemsPerPage] = useState(20);

    return (
        <FiltersContext.Provider value={{sortOrder, minPrice, maxPrice, itemsPerPage, setSortOrder, setItemsPerPage, setMinPrice, setMaxPrice}}>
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
