import './About.css';
import interiorImage from '../assets/cafe-interior.jpg';

const About = () => {
    return (
        <section id="about" className="about section">
            <div className="container">
                <div className="about-grid">
                    <div className="about-image">
                        <img src={interiorImage} alt="Cafe Sou interior" />
                        <div className="image-accent"></div>
                    </div>
                    <div className="about-content">
                        <h2 className="section-title">About Cafe Sou</h2>
                        <p className="about-text">
                            Welcome to <strong>Cafe Sou</strong>, your cozy coffee haven nestled in the heart of Bamban, Tarlac.
                            We're passionate about serving exceptional coffee and delicious food in a warm, inviting atmosphere.
                        </p>
                        <p className="about-text">
                            Our minimalist design features beautiful textured walls, warm wood accents, and a distinctive
                            green tile counter that makes every visit memorable. Whether you're catching up with friends,
                            working remotely, or simply enjoying a quiet moment, Cafe Sou is your perfect retreat.
                        </p>
                        <div className="about-stats">
                            <div className="stat-item">
                                <h3>4.4/5</h3>
                                <p>Customer Rating</p>
                            </div>
                            <div className="stat-item">
                                <h3>₱1-500</h3>
                                <p>Price Range</p>
                            </div>
                            <div className="stat-item">
                                <h3>Open Daily</h3>
                                <p>Closes at 12 AM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
