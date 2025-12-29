import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useCart } from './hooks/useCart';
import Landing from './components/Landing';
import BookList from './components/BookList';
import BookDetail from './components/BookDetail';
import Checkout from './components/Checkout';
import './App.css';

// Routing
function App() {
    const { cartItems, addToCart, removeFromCart, clearCart } = useCart();

    const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route
                    path="/books"
                    element={
                        <BookList
                            cart={cartItems}
                            onAddToCart={addToCart}
                            onRemoveFromCart={removeFromCart}
                            onClearCart={clearCart}
                            cartTotal={cartTotal}
                        />
                    }
                />
                <Route
                    path="/book/:id"
                    element={
                        <BookDetail
                            cart={cartItems}
                            onAddToCart={addToCart}
                            onRemoveFromCart={removeFromCart}
                            cartTotal={cartTotal}
                        />
                    }
                />
                <Route
                    path="/checkout"
                    element={
                        <Checkout
                            cart={cartItems}
                            onClearCart={clearCart}
                            cartTotal={cartTotal}
                        />
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
