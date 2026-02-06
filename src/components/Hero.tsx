import React from 'react';
import Button from './ui/Button';
import exteriorImage from '../assets/cafe-exterior-sign.jpg';

const Hero: React.FC = () => {
    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/30 to-black/40 z-[-1]" />
            <img
                src={exteriorImage}
                alt="Cafe Sou exterior"
                className="absolute top-0 left-0 w-full h-full object-cover z-[-2]"
            />

            <div className="text-center text-white px-8 z-10 mt-[15vh]">
                <h1 className="text-white text-4xl md:text-5xl lg:text-6xl mb-4 [text-shadow:2px_2px_8px_rgba(0,0,0,0.3)] animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]">
                    Welcome to <span className="text-sage-green">Cafe Sou</span>
                </h1>
                <p className="text-white text-lg md:text-xl lg:text-2xl mb-8 opacity-95 animate-[fadeInUp_0.8s_ease-out_0.4s_forwards]">
                    Your cozy coffee haven in Bamban, Tarlac
                </p>
                <div className="flex gap-4 justify-center flex-wrap animate-[fadeInUp_0.8s_ease-out_0.6s_forwards]">
                    <Button variant="primary" onClick={() => scrollToSection('menu')}>
                        View Menu
                    </Button>
                    <Button variant="secondary" onClick={() => scrollToSection('location')}>
                        Visit Us
                    </Button>
                </div>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center text-white text-sm animate-[fadeIn_1s_ease-out_1s_forwards] opacity-0">
                <span>Scroll Down</span>
                <div className="text-2xl mt-2 animate-bounce">↓</div>
            </div>
        </section>
    );
};

export default Hero;
