import React, { useState } from 'react';

const GiveReviews = () => {
    const [review, setReview] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3>Leave a Review</h3>
            <textarea value={review} onChange={(e) => setReview(e.target.value)} disabled={isSubmitted} required />
            <button type="submit" disabled={isSubmitted}>Submit Review</button>
        </form>
    );
};
export default GiveReviews;