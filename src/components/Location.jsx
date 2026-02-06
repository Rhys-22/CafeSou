import Button from './ui/Button';
import './Location.css';

const Location = () => {
    return (
        <section id="location" className="location section">
            <div className="container">
                <h2 className="section-title">Visit Us</h2>

                <div className="location-grid">
                    <div className="location-info">
                        <div className="info-item">
                            <div className="info-icon">📍</div>
                            <div>
                                <h3>Address</h3>
                                <p>7HXH+2VF, Bamban, Tarlac</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="info-icon">🕒</div>
                            <div>
                                <h3>Regular Hours</h3>
                                <p>Open Daily</p>
                                <p className="hours-detail">Closes at 12:00 AM</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="info-icon">💰</div>
                            <div>
                                <h3>Price Range</h3>
                                <p>₱1 - ₱500 per person</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="info-icon">⭐</div>
                            <div>
                                <h3>Rating</h3>
                                <p>4.4 / 5.0</p>
                                <p className="hours-detail">Based on 30 reviews</p>
                            </div>
                        </div>

                        <Button
                            variant="primary"
                            href="https://www.google.com/maps/place/Cafe+Sou/@15.2974015,120.5796048,17z/data=!4m15!1m8!3m7!1s0x3396eb00135a3d49:0xb38e9afa0b479882!2sCafe+Sou!8m2!3d15.2975912!4d120.5795973!10e5!16s%2Fg%2F11lz56mqyq!3m5!1s0x3396eb00135a3d49:0xb38e9afa0b479882!8m2!3d15.2975912!4d120.5795973!16s%2Fg%2F11lz56mqyq"
                            className="directions-btn"
                        >
                            Get Directions
                        </Button>
                    </div>

                    <div className="location-map">
                        <iframe
                            title="Cafe Sou Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3847.8447447324957!2d120.5796048!3d15.2975912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396eb00135a3d49%3A0xb38e9afa0b479882!2sCafe%20Sou!5e0!3m2!1sen!2sph!4v1707220800000!5m2!1sen!2sph"
                            width="100%"
                            height="100%"
                            style={{ border: 0, borderRadius: '12px' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Location;
