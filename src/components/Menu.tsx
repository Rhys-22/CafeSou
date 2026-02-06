import React from 'react';
import latteArtImage from '../assets/latte-art.jpg';
import espressoImage from '../assets/espresso.jpg';
import foodMenuImage from '../assets/food-menu.jpg';

interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: string;
    category: string;
    image: string;
}

const Menu: React.FC = () => {
    const menuItems: MenuItem[] = [
        {
            id: 1,
            name: 'Espresso',
            description: 'Rich and bold single shot',
            price: '₱80',
            category: 'Coffee',
            image: espressoImage
        },
        {
            id: 2,
            name: 'Cappuccino',
            description: 'Espresso with steamed milk foam',
            price: '₱120',
            category: 'Coffee',
            image: latteArtImage
        },
        {
            id: 3,
            name: 'Cafe Latte',
            description: 'Smooth espresso with milk',
            price: '₱130',
            category: 'Coffee',
            image: latteArtImage
        },
        {
            id: 4,
            name: 'Americano',
            description: 'Espresso with hot water',
            price: '₱100',
            category: 'Coffee',
            image: espressoImage
        },
        {
            id: 5,
            name: 'Caramel Macchiato',
            description: 'Espresso with vanilla and caramel',
            price: '₱150',
            category: 'Coffee',
            image: latteArtImage
        },
        {
            id: 6,
            name: 'Mocha',
            description: 'Chocolate espresso delight',
            price: '₱140',
            category: 'Coffee',
            image: latteArtImage
        },
        {
            id: 7,
            name: 'Croissant',
            description: 'Buttery and flaky',
            price: '₱90',
            category: 'Pastries',
            image: foodMenuImage
        },
        {
            id: 8,
            name: 'Blueberry Muffin',
            description: 'Fresh baked daily',
            price: '₱85',
            category: 'Pastries',
            image: foodMenuImage
        },
        {
            id: 9,
            name: 'Club Sandwich',
            description: 'Triple-decker classic',
            price: '₱180',
            category: 'Food',
            image: foodMenuImage
        },
        {
            id: 10,
            name: 'Pasta Carbonara',
            description: 'Creamy bacon pasta',
            price: '₱220',
            category: 'Food',
            image: foodMenuImage
        }
    ];

    return (
        <section id="menu" className="py-20 bg-white">
            <div className="max-w-[1200px] mx-auto px-5">
                <h2 className="text-center mb-12 font-['Playfair_Display'] text-4xl md:text-5xl text-coffee-brown relative after:content-[''] after:block after:w-[60px] after:h-[3px] after:bg-deep-green after:mx-auto after:mt-4">
                    Our Menu
                </h2>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {menuItems.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-all hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                                />
                                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg">
                                    <span className="text-lg font-bold text-deep-green">{item.price}</span>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-semibold text-coffee-brown">{item.name}</h3>
                                </div>
                                <p className="text-sm text-coffee-brown/60 mb-2">{item.category}</p>
                                <p className="text-coffee-brown/80 leading-relaxed">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Menu;
