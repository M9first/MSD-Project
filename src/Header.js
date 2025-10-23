// Header.js
import React, { useState } from 'react';
import './App.css'; // Import styles

const navItems = [
    { name: 'Home', section: 'home' },
    { name: 'About Us', section: 'about' },
    { name: 'Contact Us', section: 'contact' },
    { name: 'Previous Papers', section: 'papers' },
    { name: 'AIR Ranks', section: 'air' },
    { name: 'Syllabus', section: 'syllabus' },
    { name: 'Login', section: 'login' },
];

const Header = ({ activeSection, setActiveSection }) => {
    const handleSearch = (e) => {
        if (e.key === 'Enter') {
            alert('Searching for: ' + e.target.value);
        }
    };

    return (
        <header className="header">
            <nav className="nav">
                {navItems.map((item) => (
                    <a
                        key={item.section}
                        onClick={() => setActiveSection(item.section)}
                        className={`nav-link ${activeSection === item.section ? 'active' : ''}`}
                        href="#!" // Changed to #! for React
                    >
                        {item.name}
                    </a>
                ))}
                <input
                    type="text"
                    id="search"
                    placeholder="Search..."
                    onKeyPress={handleSearch}
                />
            </nav>
        </header>
    );
};

export default Header;