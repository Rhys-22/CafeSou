import Button from './ui/Button';
import './Hero.css';
import exteriorImage from '../assets/cafe-exterior-sign.jpg';

const Hero = () => {
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="home" className="hero">
            <div className="hero-overlay"></div>
            <img src={exteriorImage} alt="Cafe Sou exterior" className="hero-image" />
            <div className="hero-content">
                <h1 className="hero-title fade-in-up">Welcome to <span className="cafe-name">Cafe Sou</span></h1>
                <p className="hero-subtitle fade-in-up">Your cozy coffee haven in Bamban, Tarlac</p>
                <div className="hero-buttons fade-in-up">
                    <Button variant="primary" onClick={() => scrollToSection('menu')}>
                        View Menu
                    </Button>
                    <Button variant="secondary" onClick={() => scrollToSection('location')}>
                        Visit Us
                    </Button>
                </div>
            </div>
            <div className="hero-scroll-indicator">
                <span>Scroll Down</span>
                <div className="scroll-arrow">↓</div>
            </div>
        </section>
    );
};

export default Hero;
