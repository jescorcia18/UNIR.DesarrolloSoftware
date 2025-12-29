// src/components/Landing.jsx

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Landing.css';

export default function Landing() {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/books');
        }, 5000);

        return () => clearTimeout(timer);
    }, [navigate]);

    const handleSkip = () => {
        navigate('/books');
    };

    return (
        <div className="landing">
            <div className="landing__container">
                <div className="landing__content">
                    <h1 className="landing__title">Relatos de Papel</h1>
                    <p className="landing__subtitle">
                        Descubre el mundo de la literatura
                    </p>
                    <div className="landing__description">
                        <p>
                            Bienvenido a la mayor colección de libros clásicos y contemporáneos.
                            Encuentra tus historias favoritas y sumérgete en nuevos mundos.
                        </p>
                    </div>

                    <div className="landing__loader">
                        <span className="landing__loader-dot"></span>
                        <span className="landing__loader-dot"></span>
                        <span className="landing__loader-dot"></span>
                    </div>

                    <p className="landing__timer">
                        Redirigiendo en 5 segundos...
                    </p>

                    <button
                        className="landing__button landing__button--primary"
                        onClick={handleSkip}
                    >
                        Ir a la tienda
                    </button>
                </div>

                <div className="landing__image">
                    <div className="landing__image-placeholder">
                        📚
                    </div>
                </div>
            </div>
        </div>
    );
}
