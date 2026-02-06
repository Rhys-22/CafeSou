import React, { useState } from 'react';

interface GalleryImage {
    id: number;
    src: string;
    alt: string;
    category: string;
}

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

const Gallery: React.FC = () => {
    const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

    const galleryImages: GalleryImage[] = [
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

    const openLightbox = (image: GalleryImage) => {
        setSelectedImage(image);
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setSelectedImage(null);
        document.body.style.overflow = 'auto';
    };

    const navigateImage = (direction: 'next' | 'prev') => {
        if (!selectedImage) return;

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
        <section id="gallery" className="py-20 bg-white">
            <div className="max-w-[1200px] mx-auto px-5">
                <h2 className="text-center mb-4 font-['Playfair_Display'] text-4xl md:text-5xl text-coffee-brown relative after:content-[''] after:block after:w-[60px] after:h-[3px] after:bg-deep-green after:mx-auto after:mt-4">
                    Gallery
                </h2>
                <p className="text-center text-lg text-coffee-brown/80 mb-12 mt-2">
                    Take a peek at our cozy cafe and delicious offerings
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {galleryImages.map((image) => (
                        <div
                            key={image.id}
                            className="relative overflow-hidden rounded-xl cursor-pointer aspect-[4/3] shadow-[0_4px_15px_rgba(0,0,0,0.1)] transition-all hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(0,0,0,0.15)] group"
                            onClick={() => openLightbox(image)}
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-deep-green/85 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                <span className="text-white text-lg font-semibold uppercase tracking-wide">View Image</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Lightbox */}
                {selectedImage && (
                    <div
                        className="fixed inset-0 bg-black/95 z-[2000] flex items-center justify-center p-4 animate-[fadeIn_0.3s_ease]"
                        onClick={closeLightbox}
                    >
                        <button
                            className="absolute top-8 right-8 bg-transparent border-none text-white text-5xl cursor-pointer w-12 h-12 flex items-center justify-center rounded-full transition-all hover:bg-white/10 hover:rotate-90"
                            onClick={closeLightbox}
                        >×</button>
                        <button
                            className="absolute top-1/2 left-8 -translate-y-1/2 bg-white/10 border-none text-white text-5xl cursor-pointer w-[60px] h-[60px] flex items-center justify-center rounded-full transition-all hover:bg-white/20 backdrop-blur-sm"
                            onClick={(e) => { e.stopPropagation(); navigateImage('prev'); }}
                        >‹</button>
                        <div className="max-w-[90vw] max-h-[85vh] flex flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
                            <img
                                src={selectedImage.src}
                                alt={selectedImage.alt}
                                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-[0_10px_50px_rgba(0,0,0,0.5)]"
                            />
                            <p className="text-white text-lg text-center m-0">{selectedImage.alt}</p>
                        </div>
                        <button
                            className="absolute top-1/2 right-8 -translate-y-1/2 bg-white/10 border-none text-white text-5xl cursor-pointer w-[60px] h-[60px] flex items-center justify-center rounded-full transition-all hover:bg-white/20 backdrop-blur-sm"
                            onClick={(e) => { e.stopPropagation(); navigateImage('next'); }}
                        >›</button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Gallery;
