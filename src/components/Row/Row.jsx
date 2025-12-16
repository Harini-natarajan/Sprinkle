import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Modal from '../Modal/Modal';
import './Row.css';

const Row = ({ title, movies }) => {
    const [selectedMovie, setSelectedMovie] = useState(null);

    const handleClick = (movie) => {
        setSelectedMovie(movie);
    };

    const closePixel = () => {
        setSelectedMovie(null);
    };

    return (
        <div className="row">
            <h2>{title}</h2>
            <div className="row-posters">
                {movies.map((movie) => (
                    <img
                        key={movie.id}
                        onClick={() => handleClick(movie)}
                        className={`row-poster`}
                        src={movie.poster_path}
                        alt={movie.title}
                    />
                ))}
            </div>
            {selectedMovie && <Modal movie={selectedMovie} onClose={closePixel} />}
        </div>
    );
};

export default Row;
