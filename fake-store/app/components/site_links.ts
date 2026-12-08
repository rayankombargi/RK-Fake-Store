import { routes } from "../utils/routes";

export interface SiteLink {
    label: string,
    href: string
}

export const SITE_LINKS = {
    'home': {
        label: "Home",
        'href': routes.home
    },
    'discover': {
        label: 'Discover',
        href: routes.products
    },
    'login': {
        label: 'Login',
        href: routes.login
    },
    'register': {
        label: 'Register',
        href: routes.register
    },
    'cart': {
        label: 'Cart',
        href: routes.cart
    },
    'wishlist': {
        label: 'wishlist',
        href: routes.wishlist
    }
} satisfies Record<string, SiteLink>;