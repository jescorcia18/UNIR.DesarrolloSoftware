// src/components/Header.jsx

import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/Header.css';

export default function Header({ cartItems, cartTotal }) {
    const navigate = useNavigate();
    const location = useLocation();
    const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const handleLogoClick = () => {
        navigate('/books');
    };

    return (
        <header className="header">
            <div className="header__container">
                <div className="header__brand">
                    <button
                        className="header__logo"
                        onClick={handleLogoClick}
                    >
                        📚 Relatos de Papel
                    </button>
                </div>

                <nav className="header__nav">
                    <button
                        className={`header__nav-link ${location.pathname === '/books' ? 'header__nav-link--active' : ''}`}
                        onClick={() => navigate('/books')}
                    >
                        Catálogo
                    </button>

                    <button
                        className="header__cart-link"
                        onClick={() => navigate('/books')}
                    >
                        🛒 Carrito
                        {itemCount > 0 && (
                            <span className="header__cart-badge">{itemCount}</span>
                        )}
                    </button>
                </nav>
            </div>
        </header>
    );
}
