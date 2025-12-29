// src/components/BookDetail.jsx

import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { mockBooks } from '../data/mockBooks';
import Cart from './Cart';
import Header from './Header';
import '../styles/BookDetail.css';

export default function BookDetail({ cart, onAddToCart, onRemoveFromCart, cartTotal }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const book = mockBooks.find(b => b.id === parseInt(id));
    const [addedToCart, setAddedToCart] = useState(false);

    if (!book) {
        return (
            <div className="book-detail-page">
                <Header cartItems={cart} cartTotal={cartTotal} />
                <div className="book-detail__not-found">
                    <h2>Libro no encontrado</h2>
                    <button onClick={() => navigate('/books')}>
                        Volver al catálogo
                    </button>
                </div>
            </div>
        );
    }

    const handleAddToCart = () => {
        onAddToCart(book);
        setAddedToCart(true);
        setTimeout(() => setAddedToCart(false), 2000);
    };

    return (
        <div className="book-detail-page">
            <Header cartItems={cart} cartTotal={cartTotal} />

            <main className="book-detail-page__main">
                <button
                    className="book-detail-page__back"
                    onClick={() => navigate('/books')}
                >
                    ← Volver al catálogo
                </button>

                <div className="book-detail-page__container">
                    <section className="book-detail-page__content">
                        <div className="book-detail">
                            <div className="book-detail__image-container">
                                <img
                                    src={book.image}
                                    alt={book.title}
                                    className="book-detail__image"
                                />
                                <span className="book-detail__code">{book.code}</span>
                            </div>

                            <div className="book-detail__info">
                                <h1 className="book-detail__title">{book.title}</h1>

                                <p className="book-detail__author">Por {book.author}</p>

                                <div className="book-detail__meta">
                                    <div className="book-detail__meta-item">
                                        <span className="book-detail__meta-label">Año:</span>
                                        <span className="book-detail__meta-value">{book.year}</span>
                                    </div>
                                    <div className="book-detail__meta-item">
                                        <span className="book-detail__meta-label">Páginas:</span>
                                        <span className="book-detail__meta-value">{book.pages}</span>
                                    </div>
                                </div>

                                <p className="book-detail__description">
                                    {book.description}
                                </p>

                                <div className="book-detail__footer">
                                    <span className="book-detail__price">${book.price.toFixed(2)}</span>
                                    <button
                                        className={`book-detail__button book-detail__button--add ${addedToCart ? 'book-detail__button--added' : ''}`}
                                        onClick={handleAddToCart}
                                    >
                                        {addedToCart ? '✓ Agregado' : 'Agregar al carrito'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>

                    <aside className="book-detail-page__sidebar">
                        <Cart
                            items={cart}
                            onRemove={onRemoveFromCart}
                            total={cartTotal}
                        />
                    </aside>
                </div>
            </main>
        </div>
    );
}
