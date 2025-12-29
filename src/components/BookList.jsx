// src/components/BookList.jsx

import { useState, useEffect } from 'react';
import BookCard from './BookCard';
import SearchBar from './SearchBar';
import Cart from './Cart';
import Header from './Header';
import { mockBooks } from '../data/mockBooks';
import '../styles/BookList.css';

export default function BookList({ cart, onAddToCart, onRemoveFromCart, onClearCart, cartTotal }) {
    const [books, setBooks] = useState(mockBooks);
    const [filteredBooks, setFilteredBooks] = useState(mockBooks);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const filtered = books.filter(book =>
            book.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredBooks(filtered);
    }, [searchTerm, books]);

    return (
        <div className="book-list-page">
            <Header cartItems={cart} cartTotal={cartTotal} />

            <main className="book-list-page__main">
                <section className="book-list-page__search">
                    <SearchBar onSearch={setSearchTerm} />
                </section>

                <div className="book-list-page__container">
                    <section className="book-list-page__content">
                        <h2 className="book-list-page__title">
                            Nuestro Catálogo
                            {searchTerm && (
                                <span className="book-list-page__results">
                  ({filteredBooks.length} resultado{filteredBooks.length !== 1 ? 's' : ''})
                </span>
                            )}
                        </h2>

                        {filteredBooks.length > 0 ? (
                            <div className="book-list-page__grid">
                                {filteredBooks.map(book => (
                                    <BookCard
                                        key={book.id}
                                        book={book}
                                        onAddToCart={onAddToCart}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="book-list-page__empty">
                                <p>No se encontraron libros que coincidan con tu búsqueda.</p>
                            </div>
                        )}
                    </section>

                    <aside className="book-list-page__sidebar">
                        <Cart
                            items={cart}
                            onRemove={onRemoveFromCart}
                            onCheckout={() => window.location.href = '/checkout'}
                            onClear={onClearCart}
                            total={cartTotal}
                        />
                    </aside>
                </div>
            </main>
        </div>
    );
}
