import React, { useState, useEffect } from 'react';
import { FaPlay, FaInfoCircle } from 'react-icons/fa';
import './Banner.css';
import { getRandomBanner } from '../../services/api';

const Banner = () => {
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        const randomMovie = getRandomBanner();
        setMovie(randomMovie);
    }, []);

    const truncate = (str, n) => {
        return str?.length > n ? str.substr(0, n - 1) + "..." : str;
    };

    if (!movie) return <div className="banner-loader" />;

    return (
        <header
            className="banner"
            style={{
                backgroundSize: "cover",
                backgroundImage: `url("${movie.backdrop_path}")`,
                backgroundPosition: "center center",
            }}
        >
            <div className="banner-contents">
                <h1 className="banner-title">
                    {movie.title || movie.name || movie.original_name}
                </h1>
                <div className="banner-buttons">
                    <button className="banner-button play">
                        <FaPlay className="btn-icon" /> Play
                    </button>
                    <button className="banner-button more-info">
                        <FaInfoCircle className="btn-icon" /> More Info
                    </button>
                </div>
                <h1 className="banner-description">
                    {truncate(movie.description, 150)}
                </h1>
            </div>
            <div className="banner-fadeBottom" />
        </header>
    );
};

export default Banner;
