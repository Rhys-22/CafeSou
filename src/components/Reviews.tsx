import React, { useState } from 'react';
import Button from './ui/Button';

interface Review {
    id: number;
    name: string;
    rating: number;
    text: string;
    date: string;
}

interface FormData {
    name: string;
    rating: number;
    text: string;
}

const Reviews: React.FC = () => {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState<FormData>({
        name: '',
        rating: 5,
        text: ''
    });
    const [hoverRating, setHoverRating] = useState(0);

    const renderStars = (rating: number) => {
        return (
            <div className="flex gap-0.5">
                {[...Array(5)].map((_, index) => (
                    <span key={index} className={`text-xl ${index < rating ? 'text-[#FFB800]' : 'text-gray-300'}`}>
                        ★
                    </span>
                ))}
            </div>
        );
    };

    const renderInteractiveStars = () => {
        return (
            <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, index) => {
                    const starValue = index + 1;
                    return (
                        <span
                            key={index}
                            className={`text-3xl cursor-pointer transition-transform hover:scale-125 ${starValue <= (hoverRating || formData.rating) ? 'text-[#FFB800]' : 'text-gray-300'
                                }`}
                            onClick={() => setFormData({ ...formData, rating: starValue })}
                            onMouseEnter={() => setHoverRating(starValue)}
                            onMouseLeave={() => setHoverRating(0)}
                        >
                            ★
                        </span>
                    );
                })}
            </div>
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const newReview: Review = {
            id: reviews.length + 1,
            name: formData.name,
            rating: formData.rating,
            text: formData.text,
            date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
        };

        setReviews([newReview, ...reviews]);
        setFormData({ name: '', rating: 5, text: '' });
        setShowModal(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section id="reviews" className="py-20 bg-light-cream">
            <div className="max-w-[1200px] mx-auto px-5">
                <div className="text-center mb-12">
                    <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-coffee-brown inline-block relative after:content-[''] after:block after:w-[60px] after:h-[3px] after:bg-deep-green after:mx-auto after:mt-4 mb-6">
                        What Our Customers Say
                    </h2>
                </div>

                <div className="text-center mb-12 p-8 bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] max-w-[400px] mx-auto">
                    <h3 className="text-5xl text-deep-green mb-2">4.4</h3>
                    <div className="text-3xl text-[#FFB800] mb-2">★★★★☆</div>
                    <p className="text-coffee-brown/70 mb-4">Based on 30 reviews (Google Maps)</p>
                    <Button variant="primary" onClick={() => setShowModal(true)}>
                        Write a Review
                    </Button>
                </div>

                {reviews.length === 0 ? (
                    <div className="text-center p-16 bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] my-8 max-w-[600px] mx-auto">
                        <p className="text-xl text-coffee-brown mb-0 opacity-70">No user reviews yet. Click "Write a Review" below the rating to share your experience!</p>
                    </div>
                ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {reviews.map(review => (
                            <div key={review.id} className="p-8 bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h4 className="text-lg text-coffee-brown mb-1">{review.name}</h4>
                                        <p className="text-sm text-coffee-brown/60 m-0">{review.date}</p>
                                    </div>
                                    {renderStars(review.rating)}
                                </div>
                                <p className="leading-relaxed text-coffee-brown/85 m-0">{review.text}</p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Review Modal */}
                {showModal && (
                    <div
                        className="fixed inset-0 bg-black/70 z-[2000] flex items-center justify-center p-4 animate-[fadeIn_0.3s_ease]"
                        onClick={() => setShowModal(false)}
                    >
                        <div
                            className="bg-white p-10 rounded-2xl max-w-[500px] w-full max-h-[90vh] overflow-y-auto relative shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                className="absolute top-4 right-4 bg-transparent border-none text-3xl text-coffee-brown cursor-pointer w-10 h-10 flex items-center justify-center rounded-full transition-all hover:bg-light-cream hover:rotate-90"
                                onClick={() => setShowModal(false)}
                            >×</button>

                            <h3 className="text-coffee-brown mb-6 text-3xl font-['Playfair_Display']">Write a Review</h3>

                            <form onSubmit={handleSubmit}>
                                <div className="mb-6">
                                    <label htmlFor="name" className="block mb-2 font-semibold text-coffee-brown">Your Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your name"
                                        className="w-full p-3 border-2 border-light-cream rounded-lg text-base font-['Inter'] transition-colors focus:outline-none focus:border-deep-green"
                                    />
                                </div>

                                <div className="mb-6">
                                    <label className="block mb-2 font-semibold text-coffee-brown">Your Rating *</label>
                                    {renderInteractiveStars()}
                                    <p className="text-sm text-coffee-brown/70 m-0">{formData.rating} out of 5 stars</p>
                                </div>

                                <div className="mb-6">
                                    <label htmlFor="text" className="block mb-2 font-semibold text-coffee-brown">Your Review *</label>
                                    <textarea
                                        id="text"
                                        name="text"
                                        rows={4}
                                        value={formData.text}
                                        onChange={handleChange}
                                        required
                                        placeholder="Share your experience at Cafe Sou..."
                                        className="w-full p-3 border-2 border-light-cream rounded-lg text-base font-['Inter'] transition-colors focus:outline-none focus:border-deep-green resize-vertical"
                                    ></textarea>
                                </div>

                                <div className="flex gap-4 justify-end mt-8 max-md:flex-col">
                                    <Button type="button" variant="outline" onClick={() => setShowModal(false)}>
                                        Cancel
                                    </Button>
                                    <Button type="submit" variant="primary">
                                        Submit Review
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Reviews;
