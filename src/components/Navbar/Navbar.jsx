import React, { useState, useEffect } from 'react';
import { FaSearch, FaBell, FaCaretDown } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [searchInput, setSearchInput] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchInput.trim()) {
            navigate(`/search?q=${searchInput}`);
        }
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="navbar-left">
                <h1 className="logo" onClick={() => navigate('/')}>NETFLIX</h1>
                <ul className="nav-links">
                    <li onClick={() => navigate('/')}>Home</li>
                    <li>TV Shows</li>
                    <li>Movies</li>
                    <li>New & Popular</li>
                    <li>My List</li>
                </ul>
            </div>
            <div className="navbar-right">
                <div className={`search-box ${showSearch ? 'active' : ''}`}>
                    <FaSearch
                        className="icon"
                        onClick={() => setShowSearch(!showSearch)}
                    />
                    {showSearch && (
                        <form onSubmit={handleSearch}>
                            <input
                                type="text"
                                placeholder="Titles, people, genres"
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                                onBlur={() => !searchInput && setShowSearch(false)}
                                autoFocus
                            />
                        </form>
                    )}
                </div>
                <span className="icon-text">Kids</span>
                <FaBell className="icon" />
                <div className="profile-menu" onClick={() => navigate('/login')}>
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                        alt="Profile"
                        className="profile-icon"
                    />
                    <FaCaretDown className="icon small" />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
