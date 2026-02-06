import './Card.css';

const Card = ({ image, title, description, price, className = '' }) => {
    return (
        <div className={`card ${className}`}>
            {image && (
                <div className="card-image">
                    <img src={image} alt={title} />
                </div>
            )}
            <div className="card-content">
                {title && <h3 className="card-title">{title}</h3>}
                {description && <p className="card-description">{description}</p>}
                {price && <p className="card-price">{price}</p>}
            </div>
        </div>
    );
};

export default Card;
