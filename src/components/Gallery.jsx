import { useState } from 'react';
import './Gallery.css';

// Import all gallery images
import interiorImage from '../assets/cafe-interior.jpg';
import exteriorImage from '../assets/cafe-exterior.jpg';
import latteArtImage from '../assets/latte-art.jpg';
import espressoImage from '../assets/espresso.jpg';
import foodMenuImage from '../assets/food-menu.jpg';
import outdoorImage from '../assets/outdoor-seating.jpg';
import scheduleImage from '../assets/schedule-sign.jpg';
import staffImage from '../assets/cafe-interior-staff.jpg';
import entranceImage from '../assets/cafe-entrance.jpg';
import exteriorSignImage from '../assets/cafe-exterior-sign.jpg';

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    const galleryImages = [
        { id: 1, src: exteriorSignImage, alt: 'Cafe Sou Exterior with Sign', category: 'exterior' },
        { id: 2, src: entranceImage, alt: 'Cafe Entrance at Dusk', category: 'exterior' },
        { id: 3, src: exteriorImage, alt: 'Cafe Sou Building', category: 'exterior' },
        { id: 4, src: interiorImage, alt: 'Cozy Interior Design', category: 'interior' },
        { id: 5, src: latteArtImage, alt: 'Beautiful Latte Art', category: 'coffee' },
        { id: 6, src: espressoImage, alt: 'Fresh Espresso', category: 'coffee' },
        { id: 7, src: foodMenuImage, alt: 'Delicious Food Selection', category: 'food' },
        { id: 8, src: outdoorImage, alt: 'Outdoor Seating Area', category: 'exterior' },
        { id: 9, src: scheduleImage, alt: 'Operating Hours', category: 'info' },
        { id: 10, src: staffImage, alt: 'Our Baristas at Work', category: 'interior' }
    ];

    const openLightbox = (image) => {
        setSelectedImage(image);
        document.body.style.overflow = 'hidden'; // Prevent scrolling when lightbox is open
    };

    const closeLightbox = () => {
        setSelectedImage(null);
        document.body.style.overflow = 'auto';
    };

    const navigateImage = (direction) => {
        const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
        let newIndex;

        if (direction === 'next') {
            newIndex = (currentIndex + 1) % galleryImages.length;
        } else {
            newIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
        }

        setSelectedImage(galleryImages[newIndex]);
    };

    return (
        <section id="gallery" className="gallery section">
            <div className="container">
                <h2 className="section-title">Gallery</h2>
                <p className="gallery-subtitle">Take a peek at our cozy cafe and delicious offerings</p>

                <div className="gallery-grid">
                    {galleryImages.map((image) => (
                        <div
                            key={image.id}
                            className="gallery-item"
                            onClick={() => openLightbox(image)}
                        >
                            <img src={image.src} alt={image.alt} />
                            <div className="gallery-overlay">
                                <span className="view-text">View Image</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Lightbox */}
                {selectedImage && (
                    <div className="lightbox" onClick={closeLightbox}>
                        <button className="lightbox-close" onClick={closeLightbox}>×</button>
                        <button
                            className="lightbox-nav lightbox-prev"
                            onClick={(e) => { e.stopPropagation(); navigateImage('prev'); }}
                        >
                            ‹
                        </button>
                        <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                            <img src={selectedImage.src} alt={selectedImage.alt} />
                            <p className="lightbox-caption">{selectedImage.alt}</p>
                        </div>
                        <button
                            className="lightbox-nav lightbox-next"
                            onClick={(e) => { e.stopPropagation(); navigateImage('next'); }}
                        >
                            ›
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Gallery;
