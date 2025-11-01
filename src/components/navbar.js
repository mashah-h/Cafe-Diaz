import React from 'react';
import {Link} from 'react-router-dom';
import '../App.css';

function Navbar() {
    return (
        <nav className="nav">
            <div className="nav__logo">CAFE dIAZ</div>
            <div className="nav__links">
                <Link to="/" className="nav__link">Home</Link>
                <Link to="/menu" className="nav__link">Menu</Link>
                <Link to="/about" className="nav__link">About</Link>
            </div>
        </nav>
    )

}

export default Navbar;
