import { useState } from 'react';

export const useCart = () => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (book) => {
        const existingItem = cartItems.find(item => item.id === book.id);
        if (existingItem) {
            setCartItems(cartItems.map(item =>
                item.id === book.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setCartItems([...cartItems, { ...book, quantity: 1 }]);
        }
    };

    const removeFromCart = (bookId) => {
        setCartItems(cartItems.filter(item => item.id !== bookId));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    return { cartItems, addToCart, removeFromCart, clearCart };
};
