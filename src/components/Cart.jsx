// src/components/Cart.jsx

import CartItem from './CartItem';
import { useNavigate } from 'react-router-dom';
import '../styles/Cart.css';

export default function Cart({ items, onRemove, total }) {
    const navigate = useNavigate();
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    const handleCheckout = () => {
        navigate('/checkout');
    };

    return (
        <div className="cart">
            <div className="cart__header">
                <h3 className="cart__title">Carrito</h3>
                <span className="cart__count">{itemCount}</span>
            </div>

            {items.length > 0 ? (
                <>
                    <div className="cart__items">
                        {items.map(item => (
                            <CartItem
                                key={item.id}
                                item={item}
                                onRemove={onRemove}
                            />
                        ))}
                    </div>

                    <div className="cart__divider"></div>

                    <div className="cart__summary">
                        <div className="cart__summary-row">
                            <span className="cart__summary-label">Total:</span>
                            <span className="cart__summary-value">${total.toFixed(2)}</span>
                        </div>
                    </div>

                    <button
                        className="cart__button cart__button--checkout"
                        onClick={handleCheckout}
                    >
                        Proceder al pago
                    </button>
                </>
            ) : (
                <div className="cart__empty">
                    <p className="cart__empty-text">Tu carrito está vacío</p>
                    <p className="cart__empty-icon">🛒</p>
                </div>
            )}
        </div>
    );
}
