
import styles from './wishlist.module.css'
import WishlistContainer from './components/WishlistContainer'

export default function Wishlist() {
    return (
        <div className={styles.wishlist}>
            <h1 className={styles.wishlistTitle}>Wishlist</h1>
            <WishlistContainer/>
        </div>
    )
}