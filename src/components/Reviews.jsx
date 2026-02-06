import './Reviews.css';

const Reviews = () => {
    const reviews = [
        {
            id: 1,
            name: 'Maria Santos',
            rating: 5,
            text: 'Love the cozy atmosphere and amazing coffee! The interior design is stunning with the green tile counter. Perfect place to relax.',
            date: 'January 2026'
        },
        {
            id: 2,
            name: 'Juan Dela Cruz',
            rating: 4,
            text: 'Great food and coffee at affordable prices. The pasta carbonara is a must-try! Friendly staff and beautiful ambiance.',
            date: 'December 2025'
        },
        {
            id: 3,
            name: 'Ana Rodriguez',
            rating: 5,
            text: 'Best coffee shop in Bamban! The latte art is incredible and the outdoor seating area is perfect. Highly recommend!',
            date: 'January 2026'
        }
    ];

    const renderStars = (rating) => {
        return (
            <div className="stars">
                {[...Array(5)].map((_, index) => (
                    <span key={index} className={index < rating ? 'star filled' : 'star'}>
                        ★
                    </span>
                ))}
            </div>
        );
    };

    return (
        <section id="reviews" className="reviews section">
            <div className="container">
                <h2 className="section-title">What Our Customers Say</h2>

                <div className="overall-rating">
                    <div className="rating-score">
                        <h3>4.4</h3>
                        <div className="stars-large">
                            ★★★★☆
                        </div>
                        <p>Based on 30 reviews</p>
                    </div>
                </div>

                <div className="reviews-grid">
                    {reviews.map(review => (
                        <div key={review.id} className="review-card card">
                            <div className="review-header">
                                <div>
                                    <h4 className="review-name">{review.name}</h4>
                                    <p className="review-date">{review.date}</p>
                                </div>
                                {renderStars(review.rating)}
                            </div>
                            <p className="review-text">{review.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Reviews;
