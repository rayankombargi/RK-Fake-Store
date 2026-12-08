'use client';

import styles from './Navbar.module.css'
import { SITE_LINKS } from './site_links'
import { useEffect, useState, useMemo, memo, Suspense, useRef } from 'react';
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation';
import { routes } from '../utils/routes';
import Image from 'next/image';
import Search from './Search';
import { useCart, useUser, useWishlist } from '../context/MainContext';
import { logout } from '@/services/userService';

function AccountOptions() {
    
    const {currentUser, setCurrentUser} = useUser();
    const [profileOptions, setProfileOptions] = useState(false);
    const router = useRouter();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    useEffect(() => {
        console.log("Render Navbar");
    })


    const toggleProfileOptions = () => {
        setProfileOptions(!profileOptions);
    }   
    const hideProfOptions = (e : MouseEvent) => {
        if (profOptionsRef.current && e.composedPath().includes(profOptionsRef.current)) {
            return;
        }
        setProfileOptions(false);
    } 
    const profOptionsRef = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        document.body.addEventListener('click', hideProfOptions)
        return () => {
            document.body.removeEventListener('click', hideProfOptions)
        }
    },[])

    const toggleLogout = () => {
        logout();
        setCurrentUser(null);
        setProfileOptions(false);
        router.push(routes.home)
    }

    return (
        <div className={styles.accountOptions}>
            <button className={styles.loginButton} onClick={toggleProfileOptions}>
                {mounted && currentUser ? currentUser.username  : 'Hello, Sign in'}
            </button>

            { profileOptions && 
                (currentUser ? (
                    <div ref={profOptionsRef} className={styles.accountOptionsPanel}>
                        <p className={styles.link} onClick={toggleLogout}>Logout</p>
                    </div>
                ) : (
                    <div ref={profOptionsRef} className={styles.accountOptionsPanel}>
                        <Link href={SITE_LINKS.login.href} className={styles.link}>
                            {SITE_LINKS.login.label}
                        </Link>
                        <Link href={SITE_LINKS.register.href} className={styles.link}>
                            {SITE_LINKS.register.label}
                        </Link>                        
                    </div>
                ))}
        </div>
    );
}

function WhishlistLink({count, className} : {count : number, className? : string}) {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    return (
        <div className={`${styles.wishlist} ${className ?? ''}`}>
            <Link href={SITE_LINKS.wishlist.href} className={styles.wishlistIcon}>
                <Image 
                    src='/wishlist_light.svg'
                    alt="Cart"
                    width={32}
                    height={32}
                    className={styles.logo}                    
                />   
            </Link>
            {mounted && count > 0 && (<p>{count}</p>)}
        </div>
    );
}

function CartLink({count, className} : {count : number, className? : string}) {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    return (
        <div className={`${styles.cart} ${className ?? ''}`}>
            <Link href={SITE_LINKS.cart.href} className={styles.cartIcon}>
                <Image 
                    src='/cart_light.svg'
                    alt="Cart"
                    width={32}
                    height={32}
                    className={styles.logo}                    
                />   
            </Link>
            {mounted && count > 0 && (<p>{count}</p>)}
        </div>
    );
}

function Navbar() {
    const {cart} = useCart();
    const {currentUser} = useUser();
    const {wishlist} = useWishlist();
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    // Close the mobile menu whenever the route changes
    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    const totalCartItems = useMemo(
        () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
        [cart]
    )
    const totalWishlistItems = useMemo(
        () => wishlist.length,
    [wishlist])

    return (
        <header className={styles.header}>
            <nav className={styles.nav}>
                <div className={styles.navLeft}>
                    <Link href={SITE_LINKS.home.href} className={styles.brand}>
                        <Image 
                            src='/shoppingBag_light.svg'
                            alt="Home"
                            width={32}
                            height={32}
                            className={styles.logo}                    
                        />

                    </Link>
                    <ul className={styles.desktopLinks}>
                    <li key={SITE_LINKS.discover.href}>
                        <Link href={SITE_LINKS.discover.href} className={styles.link}>
                            {SITE_LINKS.discover.label}
                        </Link>
                    </li>
                    </ul>

                </div>
                <div className={styles.searchWrap}>
                    <Suspense fallback={null}>
                        <Search/>
                    </Suspense>
                </div>
                <CartLink count={totalCartItems} className={styles.mobileCart}/>
                <button
                    type='button'
                    className={styles.burger}
                    aria-label='Toggle menu'
                    aria-expanded={menuOpen}
                    aria-controls='nav-menu'
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <span className={`${styles.burgerLine} ${menuOpen ? styles.burgerLineOpen : ''}`}></span>
                </button>
                <div id='nav-menu' className={`${styles.navRight} ${menuOpen ? styles.navRightOpen : ''}`}>
                    <Link href={SITE_LINKS.discover.href} className={`${styles.link} ${styles.menuLink}`}>
                        {SITE_LINKS.discover.label}
                    </Link>
                    {
                        mounted && currentUser && (
                            <>
                                <Link href={SITE_LINKS.wishlist.href} className={`${styles.link} ${styles.menuLink}`}>
                                    Wishlist
                                </Link>
                                <WhishlistLink count={totalWishlistItems} className={styles.desktopWishlist}/>
                            </>
                        )
                    }
                    <AccountOptions/>
                    <CartLink count={totalCartItems} className={styles.desktopCart}/>
                </div>
            </nav>
        </header>
    )
}

export default memo(Navbar)