// src/components/SearchBar.jsx

import '../styles/SearchBar.css';

export default function SearchBar({ onSearch }) {
    const handleChange = (e) => {
        onSearch(e.target.value);
    };

    return (
        <div className="search-bar">
            <div className="search-bar__container">
                <input
                    type="text"
                    placeholder="Buscar por título de libro..."
                    className="search-bar__input"
                    onChange={handleChange}
                />
                <span className="search-bar__icon">🔍</span>
            </div>
        </div>
    );
}
