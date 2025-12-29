// src/components/CartItem.jsx

import '../styles/CartItem.css';

export default function CartItem({ item, onRemove }) {
    return (
        <div className="cart-item">
            <div className="cart-item__image">
                <img src={item.image} alt={item.title} />
            </div>

            <div className="cart-item__info">
                <h4 className="cart-item__title">{item.title}</h4>
                <p className="cart-item__author">{item.author}</p>
                <div className="cart-item__price">
                    <span className="cart-item__quantity">x{item.quantity}</span>
                    <span className="cart-item__total">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            </div>

            <button
                className="cart-item__remove"
                onClick={() => onRemove(item.id)}
                title="Eliminar del carrito"
            >
                ✕
            </button>
        </div>
    );
}
