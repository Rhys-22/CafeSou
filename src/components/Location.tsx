import React from 'react';
import Button from './ui/Button';

const Location: React.FC = () => {
    return (
        <section id="location" className="py-20 bg-white">
            <div className="max-w-[1200px] mx-auto px-5">
                <h2 className="text-center mb-12 font-['Playfair_Display'] text-4xl md:text-5xl text-coffee-brown relative after:content-[''] after:block after:w-[60px] after:h-[3px] after:bg-deep-green after:mx-auto after:mt-4">
                    Visit Us
                </h2>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <div className="text-4xl">📍</div>
                            <div>
                                <h3 className="text-2xl font-['Playfair_Display'] text-coffee-brown mb-2">Address</h3>
                                <p className="text-coffee-brown/80">7HXH+2VF, Bamban, Tarlac</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="text-4xl">🕒</div>
                            <div>
                                <h3 className="text-2xl font-['Playfair_Display'] text-coffee-brown mb-2">Regular Hours</h3>
                                <p className="text-coffee-brown/80">Open Daily</p>
                                <p className="text-sm text-coffee-brown/60">Closes at 12:00 AM</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="text-4xl">💰</div>
                            <div>
                                <h3 className="text-2xl font-['Playfair_Display'] text-coffee-brown mb-2">Price Range</h3>
                                <p className="text-coffee-brown/80">₱1 - ₱500 per person</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="text-4xl">⭐</div>
                            <div>
                                <h3 className="text-2xl font-['Playfair_Display'] text-coffee-brown mb-2">Rating</h3>
                                <p className="text-coffee-brown/80">4.4 / 5.0</p>
                                <p className="text-sm text-coffee-brown/60">Based on 30 reviews</p>
                            </div>
                        </div>

                        <Button
                            variant="primary"
                            href="https://www.google.com/maps/place/Cafe+Sou/@15.2974015,120.5796048,17z/data=!4m15!1m8!3m7!1s0x3396eb00135a3d49:0xb38e9afa0b479882!2sCafe+Sou!8m2!3d15.2975912!4d120.5795973!10e5!16s%2Fg%2F11lz56mqyq!3m5!1s0x3396eb00135a3d49:0xb38e9afa0b479882!8m2!3d15.2975912!4d120.5795973!16s%2Fg%2F11lz56mqyq"
                            className="mt-4"
                        >
                            Get Directions
                        </Button>
                    </div>

                    <div className="h-[500px] rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
                        <iframe
                            title="Cafe Sou Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3847.8447447324957!2d120.5796048!3d15.2975912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396eb00135a3d49%3A0xb38e9afa0b479882!2sCafe%20Sou!5e0!3m2!1sen!2sph!4v1707220800000!5m2!1sen!2sph"
                            width="100%"
                            height="100%"
                            className="border-0"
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
