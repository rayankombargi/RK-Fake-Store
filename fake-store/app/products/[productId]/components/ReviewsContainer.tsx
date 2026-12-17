'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

import styles from './ReviewsContainer.module.css'
import { getFilteredReviews, Review, ReviewFilters } from '@/services/reviewService'
import { useProduct } from '@/app/context/productContext';
import { useUser } from '@/app/context/MainContext';
import { routes } from '@/app/utils/routes';
import RatingContainer from './RatingContainer';
import UserReviewCreator from './UserReviewCreator';

const REVIEWS_PER_PAGE = 5;

export default function ReviewsContainer() {
    const {product, refreshProduct} = useProduct();
    const {currentUser} = useUser();
    const productId = product?.id;

    const [stars, setStars] = useState<number | undefined>(undefined);   // undefined = all ratings
    const [sortOrder, setSortOrder] = useState<ReviewFilters['sortOrder']>('highest_rated');
    const [currentPage, setCurrentPage] = useState(1);
    const [result, setResult] = useState<{items: Review[]; total: number} | null>(null);
    const [version, setVersion] = useState(0);   // bumped after a review is saved, to refetch

    useEffect(() => {
        if (!productId) return;
        let cancelled = false;
        getFilteredReviews({productId, stars, sortOrder, currentPage, reviewsPerPage: REVIEWS_PER_PAGE})
            .then((data) => { if (!cancelled) setResult(data); });
        return () => { cancelled = true; };
    }, [productId, stars, sortOrder, currentPage, version]);

    if (!product) return null;

    const totalPages = Math.max(1, Math.ceil((result?.total ?? 0) / REVIEWS_PER_PAGE));

    const onReviewSaved = () => {
        setCurrentPage(1);
        setVersion((v) => v + 1);
        void refreshProduct();      // the product's average rating changed
    }

    return (
        <section className={styles.reviewsContainer} aria-labelledby="reviews-title">
            <h2 id="reviews-title" className={styles.title}>Customer Reviews</h2>

            {
                currentUser ? (
                    <UserReviewCreator key={`${product.id}-${currentUser.sub}`}
                        productId={product.id} userId={currentUser.sub} onSaved={onReviewSaved}
                    />
                ) : (
                    <div className={styles.signIn}>
                        <p>Want to share your opinion?</p>
                        <div className={styles.signInLinks}>
                            <Link href={routes.login} className={styles.primaryLink}>Log in</Link>
                            <Link href={routes.register} className={styles.secondaryLink}>Sign up</Link>
                        </div>
                    </div>
                )
            }

            <div className={styles.filters}>
                <label>
                    Stars
                    <select value={stars ?? ''} onChange={(e) => {
                        setStars(e.target.value ? Number(e.target.value) : undefined);
                        setCurrentPage(1);
                    }}>
                        <option value="">All</option>
                        {[5, 4, 3, 2, 1].map((n) => (
                            <option value={n} key={n}>{n} star{n > 1 ? 's' : ''}</option>
                        ))}
                    </select>
                </label>
                <label>
                    Sort by
                    <select value={sortOrder} onChange={(e) => {
                        setSortOrder(e.target.value as ReviewFilters['sortOrder']);
                        setCurrentPage(1);
                    }}>
                        <option value="highest_rated">Highest rated</option>
                        <option value="lowest_rated">Lowest rated</option>
                    </select>
                </label>
            </div>

            {
                !result ? (
                    <p className={styles.empty}>Loading reviews...</p>
                ) : result.items.length === 0 ? (
                    <p className={styles.empty}>{stars ? `No ${stars}-star reviews.` : 'No reviews yet.'}</p>
                ) : (
                    <ul className={styles.list}>
                        {result.items.map((review) => (
                            <li key={review.id} className={styles.review}>
                                <div className={styles.reviewHeader}>
                                    <RatingContainer productRating={review.userRating}/>
                                    <span className={styles.meta}>
                                        {review.userId === currentUser?.sub ? 'You' : 'Customer'}
                                        {' · '}
                                        {new Date(review.date).toLocaleDateString()}
                                    </span>
                                </div>
                                <h3 className={styles.reviewTitle}>{review.reviewTitle}</h3>
                                <p className={styles.reviewDescription}>{review.reviewDescription}</p>
                            </li>
                        ))}
                    </ul>
                )
            }

            {
                totalPages > 1 && (
                    <nav className={styles.pagination} aria-label="Review pages">
                        <button type="button" onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage <= 1}>
                            Previous
                        </button>
                        <span>Page {currentPage} of {totalPages}</span>
                        <button type="button" onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage >= totalPages}>
                            Next
                        </button>
                    </nav>
                )
            }
        </section>
    )
}
