'use client';

import { FormEvent, useEffect, useState } from 'react';

import styles from './UserReviewCreator.module.css'
import { createReview, updateReview, getProductReviews } from '@/services/reviewService'

export default function UserReviewCreator({productId, userId, onSaved} : {
    productId : number,
    userId : number,
    onSaved : () => void,
}) {
    const [reviewId, setReviewId] = useState<number | null>(null);   // set when the user already reviewed this product
    const [rating, setRating] = useState(0);                         // 0 = not chosen
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState<{text : string, isError : boolean} | null>(null);

    // one review per user: an existing one is edited instead of adding another
    useEffect(() => {
        let cancelled = false;
        getProductReviews(productId).then((reviews) => {
            if (cancelled) return;
            const own = reviews.find((review) => review.userId === userId);
            if (own) {
                setReviewId(own.id);
                setRating(own.userRating);
                setTitle(own.reviewTitle);
                setDescription(own.reviewDescription);
            }
            setLoading(false);
        });
        return () => { cancelled = true; };
    }, [productId, userId]);

    async function handleSubmit(e : FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!rating) {
            setMessage({text: 'Choose a star rating.', isError: true});
            return;
        }
        if (!title.trim() || !description.trim()) {
            setMessage({text: 'Write a title and a review.', isError: true});
            return;
        }

        setSaving(true);
        setMessage(null);
        const review = {userId, productId, userRating: rating, reviewTitle: title.trim(), reviewDescription: description.trim()};
        const saved = reviewId ? await updateReview(reviewId, review) : await createReview(review);
        setSaving(false);

        if (!saved) {
            setMessage({text: "Couldn't save your review. Please try again.", isError: true});
            return;
        }
        setReviewId(saved.id);
        setMessage({text: 'Your review was saved.', isError: false});
        onSaved();
    }

    if (loading) return <p className={styles.loading}>Loading...</p>

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <h3 className={styles.heading}>{reviewId ? 'Edit your review' : 'Write a review'}</h3>

            <fieldset className={styles.starPicker}>
                <legend>Your rating</legend>
                {[1, 2, 3, 4, 5].map((value) => (
                    <label key={value} className={value <= Math.round(rating) ? styles.filledStar : styles.star}>
                        <input type="radio" name="rating" value={value}
                            checked={rating === value}
                            onChange={() => setRating(value)}
                            aria-label={`${value} star${value > 1 ? 's' : ''}`}
                        />
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 2l2.94 6.26 6.56.99-4.75 4.87 1.12 6.88L12 17.75 6.13 21l1.12-6.88L2.5 9.25l6.56-.99z"/>
                        </svg>
                    </label>
                ))}
            </fieldset>

            <label className={styles.field}>
                Title
                <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={255} required
                    placeholder="Sum it up in a few words"
                />
            </label>

            <label className={styles.field}>
                Review
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={2048} required
                    rows={4} placeholder="What did you like or dislike?"
                />
            </label>

            {message && (
                <p role="status" className={message.isError ? styles.error : styles.success}>{message.text}</p>
            )}

            <button type="submit" className={styles.submit} disabled={saving}>
                {saving ? 'Saving...' : reviewId ? 'Update review' : 'Post review'}
            </button>
        </form>
    )
}
