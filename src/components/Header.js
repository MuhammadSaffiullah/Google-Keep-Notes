import React, { useContext } from 'react';
import { NotesContext } from '../context/NotesContext';
import { FiSearch, FiMenu, FiSun, FiMoon } from 'react-icons/fi';
import { SiGooglekeep } from 'react-icons/si';

const Header = ({ toggleSidebar }) => {
    const { searchQuery, setSearchQuery, theme, toggleTheme } = useContext(NotesContext);

    return (
        <header className="header">
            <div className="header-left">
                <button className="icon-btn" onClick={toggleSidebar}>
                    <FiMenu size={24} />
                </button>
                <div className="logo-container">
                    <SiGooglekeep size={30} color="#fbbc04" />
                    <span className="logo-text">Keep Notes</span>
                </div>
            </div>

            <div className="search-bar-container">
                <div className="search-bar">
                    <button className="search-icon-btn">
                        <FiSearch size={20} />
                    </button>
                    <input
                        type="text"
                        placeholder="Search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="header-right" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button className="icon-btn" onClick={toggleTheme} title="Toggle Theme">
                    {theme === 'light' ? <FiMoon size={24} /> : <FiSun size={24} />}
                </button>
                {/* Placeholder for user profile or other settings */}
                <div className="profile-placeholder">S</div>
            </div>
        </header>
    );
};

export default Header;
