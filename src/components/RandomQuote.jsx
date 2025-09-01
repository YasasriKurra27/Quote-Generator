import React, { useState, useEffect } from 'react';
import './RandomQuote.css';

function RandomQuote() {
    const [currentQuote, setCurrentQuote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [favorites, setFavorites] = useState(() => {
        const stored = localStorage.getItem('favoriteQuotes');
        return stored ? JSON.parse(stored) : [];
    });

    const fetchQuote = () => {
        setLoading(true);
        fetch('https://dummyjson.com/quotes/random')
            .then(res => res.json())
            .then(data => {
                setCurrentQuote(data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching quote:', error);
                setLoading(false);
            });
    };

    const saveToFavorites = () => {
        if (!currentQuote) return;

        const isAlreadySaved = favorites.some(
            (quote) => quote.id === currentQuote.id
        );

        if (!isAlreadySaved) {
            const updatedFavorites = [...favorites, currentQuote];
            setFavorites(updatedFavorites);
            localStorage.setItem('favoriteQuotes', JSON.stringify(updatedFavorites));
        }
    };

    const removeFromFavorites = (id) => {
        const updatedFavorites = favorites.filter((quote) => quote.id !== id);
        setFavorites(updatedFavorites);
        localStorage.setItem('favoriteQuotes', JSON.stringify(updatedFavorites));
    };

    useEffect(() => {
        fetchQuote();
    }, []);

    if (loading) {
        return (
            <div className="quote-container">
                <p className="loading">Loading...</p>
            </div>
        );
    }

    if (!currentQuote) {
        return (
            <div className="quote-container">
                <p className="error">Failed to load quote.</p>
            </div>
        );
    }

    return (
        <div className="quote-container">
            <div className="quote-card">
                <h2 className="title">Random Quote</h2>
                <p className="quote">"{currentQuote.quote}"</p>
                <p className="author">- {currentQuote.author || 'Unknown'}</p>
                <div className="buttons">
                    <button className="new-quote-btn" onClick={fetchQuote}>
                        New Quote
                    </button>
                    <button className="save-btn" onClick={saveToFavorites}>
                        ❤️ Save to Favorites
                    </button>
                </div>
            </div>

            {favorites.length > 0 && (
                <div className="favorites-section">
                    <h3>Saved Quotes</h3>
                    <ul className="favorites-list">
                        {favorites.map((quote) => (
                            <li key={quote.id} className="favorite-item">
                                <span>
                                    "{quote.quote}" — <strong>{quote.author || 'Unknown'}</strong>
                                </span>
                                <button
                                    className="remove-btn"
                                    onClick={() => removeFromFavorites(quote.id)}
                                >
                                    ❌ Remove
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}

export default RandomQuote;
