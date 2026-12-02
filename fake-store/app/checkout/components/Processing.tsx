
'use client';

import { useEffect } from 'react';
import styles from './Processing.module.css'

export default function Processing() {
    // Lock page scrolling while the full-screen modal is open
    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = previousOverflow;
        }
    }, []);

    return (
        <div className={styles.overlay} role='dialog' aria-modal='true' aria-labelledby='processing-title'>
            <div className={styles.modal}>
                <div className={styles.spinner} aria-hidden='true'></div>
                <h2 id='processing-title' className={styles.title}>Processing your payment</h2>
                <p className={styles.message} aria-live='polite'>
                    Please don&apos;t close or refresh this page.
                </p>
                <div className={styles.progressTrack} aria-hidden='true'>
                    <div className={styles.progressBar}></div>
                </div>
            </div>
        </div>
    )
}
