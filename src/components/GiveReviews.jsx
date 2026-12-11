import React, { useState } from 'react';

const GiveReviews = ({ doctorId, doctorName }) => {
    const [reviewData, setReviewData] = useState({});
    const [form, setForm] = useState({ name: '', rating: '', review: '' });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Guardar la reseña asociada al doctorId
        setReviewData({ ...reviewData, [doctorId]: form });
    };

    const isReviewed = !!reviewData[doctorId];

    return (
        <div className="review-container">
            <h3>Review for {doctorName}</h3>
            {!isReviewed ? (
                <form onSubmit={handleSubmit}>
                    <input type="text" name="name" placeholder="Your Name" onChange={handleChange} required />
                    <select name="rating" onChange={handleChange} required>
                        <option value="">Rating (1-5)</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </select>
                    <textarea name="review" placeholder="Your Review" onChange={handleChange} required />
                    <button type="submit">Submit Review</button>
                </form>
            ) : (
                <button disabled>Review Given</button>
            )}
        </div>
    );
};
export default GiveReviews;