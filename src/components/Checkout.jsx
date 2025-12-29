// src/components/Checkout.jsx

import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './Header';
import '../styles/Checkout.css';

export default function Checkout({ cart, onClearCart, cartTotal }) {
    const navigate = useNavigate();

    useEffect(() => {
        if (cart.length === 0) {
            navigate('/books');
        }
    }, []);

    const handleConfirmPurchase = () => {
        alert('¡Pedido realizado exitosamente! Gracias por tu compra.');
        onClearCart();
        navigate('/books');
    };

    return (
        <div className="checkout-page">
            <Header cartItems={cart} cartTotal={cartTotal} />

            <main className="checkout-page__main">
                <div className="checkout-page__container">
                    <section className="checkout-page__content">
                        <h1 className="checkout-page__title">Resumen de Pedido</h1>

                        <div className="checkout">
                            <h2 className="checkout__section-title">Libros a comprar:</h2>

                            <div className="checkout__items">
                                {cart.map(item => (
                                    <div key={item.id} className="checkout__item">
                                        <div className="checkout__item-info">
                                            <h3 className="checkout__item-title">{item.title}</h3>
                                            <p className="checkout__item-author">{item.author}</p>
                                            <span className="checkout__item-quantity">Cantidad: {item.quantity}</span>
                                        </div>
                                        <div className="checkout__item-price">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="checkout__divider"></div>

                            <div className="checkout__summary">
                                <div className="checkout__summary-row">
                                    <span className="checkout__summary-label">Subtotal:</span>
                                    <span className="checkout__summary-value">${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="checkout__summary-row">
                                    <span className="checkout__summary-label">Impuestos:</span>
                                    <span className="checkout__summary-value">$0.00</span>
                                </div>
                                <div className="checkout__summary-row checkout__summary-row--total">
                                    <span className="checkout__summary-label">Total:</span>
                                    <span className="checkout__summary-value">${cartTotal.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="checkout__actions">
                                <button
                                    className="checkout__button checkout__button--cancel"
                                    onClick={() => navigate('/books')}
                                >
                                    Continuar comprando
                                </button>
                                <button
                                    className="checkout__button checkout__button--confirm"
                                    onClick={handleConfirmPurchase}
                                >
                                    Confirmar compra
                                </button>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
