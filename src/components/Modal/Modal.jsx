import React from 'react';
import './Modal.css';
import { FaTimes } from 'react-icons/fa';

const Modal = ({ movie, onClose }) => {
    if (!movie) return null;

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>
                    <FaTimes />
                </button>
                <div className="modal-video-container">
                    {/* Using mock trailer logic logic - in real app would verify key */}
                    <iframe
                        width="100%"
                        height="400"
                        src={`https://www.youtube.com/embed/${movie.video}?autoplay=1&mute=0`}
                        title={movie.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
                <div className="modal-details">
                    <h2>{movie.title}</h2>
                    <div className="modal-meta">
                        <span className="match-score">98% Match</span>
                        <span className="year">2023</span>
                        <span className="rating">TV-MA</span>
                    </div>
                    <p className="modal-description">{movie.description}</p>
                </div>
            </div>
        </div>
    );
};

export default Modal;
