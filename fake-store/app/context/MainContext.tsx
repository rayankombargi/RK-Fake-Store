'use client';

import { createContext, useContext, useEffect, useState, ReactNode, Dispatch, SetStateAction} from "react";
import { Product, getProducts } from "../../services/productService";
import { UserSession } from '../../services/userService'
import {fetchCurrentUser} from '@/services/userService'
import {getUserWishlistItems, updateUserWishlistItems} from '@/services/wishlistService'

interface ProductsState {
    products: Product[];
    setProducts: Dispatch<SetStateAction<Product[]>>
    productsSearch: Product[];
    setProductsSearch: Dispatch<SetStateAction<Product[]>>;
    loading: boolean;
}

interface CartState {
    cart: Record<number, number>;
    setCart: Dispatch<SetStateAction<Record<number, number>>>;    
    cartLoaded: boolean;
}

interface UserState {
    currentUser: UserSession | null
    setCurrentUser: Dispatch<SetStateAction<UserSession | null>>
}

interface WishlistState {
    wishlist: number[];
    setWishlist: Dispatch<SetStateAction<number[]>>;
    wishlistLoaded: boolean;
}


const ProductsContext = createContext<ProductsState | null>(null);
const CartContext = createContext<CartState | null>(null);
const UserContext = createContext<UserState | null>(null);
const WishlistContext = createContext<WishlistState | null>(null);

export function MainProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>([]);
    const [productsSearch, setProductsSearch] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [cart, setCart]  = useState<Record<number, number>>({});
    const [cartLoaded, setCartLoaded] = useState(false)
    const [currentUser, setCurrentUser] = useState<UserSession | null>(null)
    const [wishlist, setWishlist] = useState<number[]>([]);
    const [wishlistOwner, setWishlistOwner] = useState<number | null>(null);
    const [wishlistLoaded, setWishlistLoaded] = useState(false);

    useEffect(() => {
        try {
            const raw : string | null = localStorage.getItem('cart');
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
                    setCart(parsed as Record<number, number>);
                }
            }
        } catch{}
        setCartLoaded(true);
    }, [])

    useEffect(() => {
        if (!cartLoaded) return;   // don't overwrite the saved cart before it's loaded
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart, cartLoaded]);

    useEffect(() => {
        const loadCurrentUser = async () => {
            setCurrentUser(await fetchCurrentUser());
        };
        void loadCurrentUser();
        console.log(currentUser?.username);
    }, [])


    useEffect(() => {
        if (!currentUser) {
            setWishlist([]);
            setWishlistOwner(null);
            setWishlistLoaded(false);
            return;
        }
        let ignore = false;
        setWishlistLoaded(false);
        getUserWishlistItems(currentUser.sub).then((ids) => {
            if (ignore) return;
            if (ids) {
                setWishlist(ids);
                setWishlistOwner(currentUser.sub);
            }
            setWishlistLoaded(true);   // the request finished, even if it failed
        });
        return () => {
            ignore = true;
        };
    }, [currentUser])


    useEffect(() => {
        if (!currentUser || wishlistOwner !== currentUser.sub) return;
        // don't setWishlist with the result: that would run this effect again, forever
        void updateUserWishlistItems(currentUser.sub, wishlist);
    }, [wishlist, wishlistOwner, currentUser])




    return (
        <ProductsContext.Provider value={{ products, setProducts, loading, productsSearch, setProductsSearch }}>
        <CartContext.Provider value={{cart, setCart, cartLoaded}}>
        <UserContext.Provider value={{currentUser, setCurrentUser}}>
        <WishlistContext.Provider value={{wishlist, setWishlist, wishlistLoaded}}>
            {children}
        </WishlistContext.Provider>
        </UserContext.Provider>
        </CartContext.Provider>
        </ProductsContext.Provider>
    );
}

export function useProducts() {
    const context = useContext(ProductsContext);
    if (!context) throw new Error('useProducts must be used inside MainProvider');
    return context;
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart must be used inside MainProvider');
    return context;
}

export function useUser() {
    const context = useContext(UserContext);
    if (!context) throw new Error('useUser must be used inside MainProvider');
    return context;
}

export function useWishlist() {
    const context = useContext(WishlistContext);
    if (!context) throw new Error('useWishlist must be used inside MainProvider');
    return context;
}

const maxLen = 65;

export function truncate(str : string, maxLen : number) {
    if (str.length <= maxLen) return str;
    const cut = str.slice(0, maxLen);
    const lastSpace = cut.lastIndexOf(' ');
    return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut) + '...';
}

