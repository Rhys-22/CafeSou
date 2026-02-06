import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setMenuOpen(false);
        }
    };

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
        e.preventDefault();
        scrollToSection(sectionId);
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-[0_2px_20px_rgba(0,0,0,0.1)] py-3' : 'bg-transparent py-5'
            }`}>
            <div className="max-w-[1200px] mx-auto px-5 flex items-center justify-between">
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
                    <span className="font-['Playfair_Display'] text-2xl font-bold text-dark-green tracking-wide">
                        Cafe Sou
                    </span>
                </div>

                <button
                    className="md:hidden text-3xl text-coffee-brown cursor-pointer bg-transparent border-none"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? '×' : '☰'}
                </button>

                <ul className={`
          flex gap-8 list-none m-0 p-0
          max-md:fixed max-md:top-0 max-md:right-0 max-md:h-screen max-md:w-[280px] 
          max-md:bg-white max-md:flex-col max-md:pt-20 max-md:px-8 max-md:shadow-[-2px_0_20px_rgba(0,0,0,0.1)]
          max-md:transition-transform max-md:duration-300
          ${menuOpen ? 'max-md:translate-x-0' : 'max-md:translate-x-full'}
        `}>
                    <li><a href="#home" onClick={(e) => handleLinkClick(e, 'home')} className={`font-medium transition-colors ${scrolled ? 'text-coffee-brown hover:text-deep-green' : 'text-white hover:text-cream'}`}>Home</a></li>
                    <li><a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className={`font-medium transition-colors ${scrolled ? 'text-coffee-brown hover:text-deep-green' : 'text-white hover:text-cream'}`}>About</a></li>
                    <li><a href="#menu" onClick={(e) => handleLinkClick(e, 'menu')} className={`font-medium transition-colors ${scrolled ? 'text-coffee-brown hover:text-deep-green' : 'text-white hover:text-cream'}`}>Menu</a></li>
                    <li><a href="#gallery" onClick={(e) => handleLinkClick(e, 'gallery')} className={`font-medium transition-colors ${scrolled ? 'text-coffee-brown hover:text-deep-green' : 'text-white hover:text-cream'}`}>Gallery</a></li>
                    <li><a href="#reviews" onClick={(e) => handleLinkClick(e, 'reviews')} className={`font-medium transition-colors ${scrolled ? 'text-coffee-brown hover:text-deep-green' : 'text-white hover:text-cream'}`}>Reviews</a></li>
                    <li><a href="#location" onClick={(e) => handleLinkClick(e, 'location')} className={`font-medium transition-colors ${scrolled ? 'text-coffee-brown hover:text-deep-green' : 'text-white hover:text-cream'}`}>Location</a></li>
                    <li><a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className={`font-medium transition-colors ${scrolled ? 'text-coffee-brown hover:text-deep-green' : 'text-white hover:text-cream'}`}>Contact</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
