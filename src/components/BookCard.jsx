// src/components/BookCard.jsx

import { useNavigate } from 'react-router-dom';
import '../styles/BookCard.css';

export default function BookCard({ book, onAddToCart }) {
    const navigate = useNavigate();

    const handleCardClick = () => {
        navigate(`/book/${book.id}`);
    };

    const handleAddClick = (e) => {
        e.stopPropagation();
        onAddToCart(book);
    };

    return (
        <div className="book-card" onClick={handleCardClick}>
            <div className="book-card__image-container">
                <img
                    src={book.image}
                    alt={book.title}
                    className="book-card__image"
                />
                <span className="book-card__code">{book.code}</span>
            </div>

            <div className="book-card__content">
                <h3 className="book-card__title">{book.title}</h3>
                <p className="book-card__author">{book.author}</p>

                <div className="book-card__meta">
                    <span className="book-card__year">{book.year}</span>
                    <span className="book-card__pages">{book.pages} págs</span>
                </div>

                <div className="book-card__footer">
                    <span className="book-card__price">${book.price.toFixed(2)}</span>
                    <button
                        className="book-card__button book-card__button--add"
                        onClick={handleAddClick}
                    >
                        Agregar
                    </button>
                </div>
            </div>
        </div>
    );
}
