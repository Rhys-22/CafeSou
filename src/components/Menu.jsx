import Card from './ui/Card';
import './Menu.css';
import latteImage from '../assets/latte-art.jpg';
import espressoImage from '../assets/espresso.jpg';
import foodImage from '../assets/food-menu.jpg';

const Menu = () => {
    const menuItems = [
        {
            id: 1,
            title: 'Signature Latte',
            description: 'Perfectly crafted latte with stunning art',
            price: '₱150',
            image: latteImage,
            category: 'Coffee'
        },
        {
            id: 2,
            title: 'Espresso',
            description: 'Rich, bold espresso shot',
            price: '₱120',
            image: espressoImage,
            category: 'Coffee'
        },
        {
            id: 3,
            title: 'Crispy Chicken Katsu',
            description: 'Golden fried chicken with Japanese-style breading',
            price: '₱280',
            image: foodImage,
            category: 'Food'
        },
        {
            id: 4,
            title: 'Gourmet Burger',
            description: 'Juicy burger with fresh ingredients',
            price: '₱250',
            image: foodImage,
            category: 'Food'
        },
        {
            id: 5,
            title: 'Pasta Carbonara',
            description: 'Creamy pasta with bacon and parmesan',
            price: '₱220',
            image: foodImage,
            category: 'Food'
        },
        {
            id: 6,
            title: 'Cappuccino',
            description: 'Classic Italian cappuccino',
            price: '₱140',
            image: latteImage,
            category: 'Coffee'
        }
    ];

    return (
        <section id="menu" className="menu section">
            <div className="container">
                <h2 className="section-title">Our Menu</h2>
                <p className="menu-subtitle">Delicious coffee and food, all under ₱500</p>

                <div className="menu-grid">
                    {menuItems.map(item => (
                        <Card
                            key={item.id}
                            image={item.image}
                            title={item.title}
                            description={item.description}
                            price={item.price}
                        />
                    ))}
                </div>

                <div className="menu-cta">
                    <p>Want to see our full menu?</p>
                    <a href="#contact" className="menu-link">Contact us for more details</a>
                </div>
            </div>
        </section>
    );
};

export default Menu;
