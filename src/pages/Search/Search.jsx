import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Modal from '../../components/Modal/Modal';
import { categories } from '../../services/api';
import './Search.css';

const Search = () => {
    const [searchResults, setSearchResults] = useState([]);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const query = new URLSearchParams(useLocation().search).get('q');
    const navigate = useNavigate();

    useEffect(() => {
        if (query) {
            // Flatten all movies and filter
            const allMovies = categories.flatMap(cat => cat.items);
            const uniqueMovies = Array.from(new Set(allMovies.map(a => a.id)))
                .map(id => {
                    return allMovies.find(a => a.id === id);
                });

            const results = uniqueMovies.filter(movie =>
                movie.title.toLowerCase().includes(query.toLowerCase())
            );
            setSearchResults(results);
        }
    }, [query]);

    const handleClick = (movie) => {
        setSelectedMovie(movie);
    };

    return (
        <div className="search-page">
            <Navbar />
            <div className="search-results-container">
                <h2>Results for "{query}"</h2>
                {searchResults.length > 0 ? (
                    <div className="search-grid">
                        {searchResults.map(movie => (
                            <div key={movie.id} className="search-card" onClick={() => handleClick(movie)}>
                                <img src={movie.poster_path} alt={movie.title} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="no-results">
                        <p>Your search for "{query}" did not have any matches.</p>
                        <p>Suggestions:</p>
                        <ul>
                            <li>Try different keywords</li>
                            <li>Looking for a movie or TV show?</li>
                            <li>Try using a movie, TV show title, or an actor</li>
                        </ul>
                    </div>
                )}
            </div>
            {selectedMovie && <Modal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />}
        </div>
    );
};

export default Search;
