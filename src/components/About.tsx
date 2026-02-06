import React from 'react';
import interiorImage from '../assets/cafe-interior.jpg';

const About: React.FC = () => {
    return (
        <section id="about" className="py-20 bg-light-cream">
            <div className="max-w-[1200px] mx-auto px-5">
                <h2 className="text-center mb-12 font-['Playfair_Display'] text-4xl md:text-5xl text-coffee-brown relative after:content-[''] after:block after:w-[60px] after:h-[3px] after:bg-deep-green after:mx-auto after:mt-4">
                    About Cafe Sou
                </h2>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h3 className="text-3xl mb-4 text-coffee-brown font-['Playfair_Display']">Your Cozy Coffee Haven</h3>
                        <p className="text-lg leading-relaxed text-coffee-brown/90 mb-4">
                            Welcome to Cafe Sou, where every cup tells a story. Nestled in the heart of Bamban, Tarlac,
                            we're more than just a coffee shop – we're a community gathering place where friends meet,
                            ideas flourish, and memories are made.
                        </p>
                        <p className="text-lg leading-relaxed text-coffee-brown/90 mb-4">
                            Our passion for quality coffee and delicious food drives everything we do. From our carefully
                            sourced beans to our handcrafted beverages, we ensure every visit is a delightful experience.
                        </p>
                        <p className="text-lg leading-relaxed text-coffee-brown/90">
                            With affordable prices ranging from ₱1 to ₱500, we believe great coffee should be accessible
                            to everyone. Join us for a cup and discover why we're rated 4.4 out of 5 stars by our wonderful customers.
                        </p>
                    </div>

                    <div className="relative">
                        <img
                            src={interiorImage}
                            alt="Cafe Sou Interior"
                            className="w-full h-auto rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
