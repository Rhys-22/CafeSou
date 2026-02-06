import React, { useState } from 'react';
import Button from './ui/Button';

interface FormData {
    name: string;
    email: string;
    message: string;
}

const Contact: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            setFormData({ name: '', email: '', message: '' });
            setSubmitted(false);
        }, 3000);
    };

    return (
        <section id="contact" className="py-20 bg-light-cream">
            <div className="max-w-[1200px] mx-auto px-5">
                <h2 className="text-center mb-12 font-['Playfair_Display'] text-4xl md:text-5xl text-coffee-brown relative after:content-[''] after:block after:w-[60px] after:h-[3px] after:bg-deep-green after:mx-auto after:mt-4">
                    Get in Touch
                </h2>

                <div className="grid md:grid-cols-2 gap-12">
                    <div>
                        <h3 className="text-3xl mb-6 text-coffee-brown font-['Playfair_Display']">Contact Information</h3>

                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="text-3xl">📧</div>
                                <div>
                                    <h4 className="text-xl font-semibold text-coffee-brown mb-1">Email</h4>
                                    <p className="text-coffee-brown/80">info@cafesou.ph</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="text-3xl">📞</div>
                                <div>
                                    <h4 className="text-xl font-semibold text-coffee-brown mb-1">Phone</h4>
                                    <p className="text-coffee-brown/80">+63 912 345 6789</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="text-3xl">🌐</div>
                                <div>
                                    <h4 className="text-xl font-semibold text-coffee-brown mb-1">Social Media</h4>
                                    <div className="flex gap-3 mt-2">
                                        <a
                                            href="https://facebook.com"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-10 h-10 rounded-full bg-coffee-brown text-white flex items-center justify-center hover:bg-deep-green transition-all hover:scale-110"
                                            aria-label="Facebook"
                                        >
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                            </svg>
                                        </a>
                                        <a
                                            href="https://instagram.com"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-10 h-10 rounded-full bg-coffee-brown text-white flex items-center justify-center hover:bg-deep-green transition-all hover:scale-110"
                                            aria-label="Instagram"
                                        >
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block mb-2 font-semibold text-coffee-brown">Name *</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Your name"
                                    className="w-full p-3 border-2 border-light-cream rounded-lg text-base font-['Inter'] transition-colors focus:outline-none focus:border-deep-green"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block mb-2 font-semibold text-coffee-brown">Email *</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="your.email@example.com"
                                    className="w-full p-3 border-2 border-light-cream rounded-lg text-base font-['Inter'] transition-colors focus:outline-none focus:border-deep-green"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block mb-2 font-semibold text-coffee-brown">Message *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    placeholder="Tell us what's on your mind..."
                                    className="w-full p-3 border-2 border-light-cream rounded-lg text-base font-['Inter'] transition-colors focus:outline-none focus:border-deep-green resize-vertical"
                                ></textarea>
                            </div>

                            {submitted && (
                                <div className="p-4 bg-green-100 border-2 border-green-500 text-green-700 rounded-lg">
                                    Thank you! Your message has been sent successfully.
                                </div>
                            )}

                            <Button type="submit" variant="primary" className="w-full">
                                Send Message
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
