'use client';
import styles from './RatingContainer.module.css'

function StarRow() {
    return (
        <span className={styles.row}>
            {Array.from({length: 5}, (_, i) => (
                <svg key={i} className={styles.star} viewBox="0 0 24 24">
                    <path d="M12 2l2.94 6.26 6.56.99-4.75 4.87 1.12 6.88L12 17.75 6.13 21l1.12-6.88L2.5 9.25l6.56-.99z"/>
                </svg>
            ))}
        </span>
    )
}

export default function RatingContainer({productRating} : {productRating : number | null}) {
    if (productRating == null) {
        return <p className={styles.noRating}>No ratings yet</p>
    }

    const rating = Math.min(Math.max(productRating, 0), 5);

    return (
        <div className={styles.ratingContainer} role="img" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
            {/* grey stars underneath, gold stars on top cut off at the rating's width */}
            <span className={styles.stars} aria-hidden="true">
                <StarRow/>
                <span className={styles.filled} style={{width: `${(rating / 5) * 100}%`}}>
                    <StarRow/>
                </span>
            </span>
            <span className={styles.value} aria-hidden="true">{rating.toFixed(1)}</span>
        </div>
    )
}
