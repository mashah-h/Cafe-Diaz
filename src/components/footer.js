import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

// Function to scroll to top of the page
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};

function Footer() {
    return(
        <footer className="footer">
            <div className="footer__content">
                <div className="footer__section">
                    <p className="footer__copyright">&copy; 2025 CAFE dIAZ. All rights reserved.</p>
                </div>
                
                <div className="footer__section">
                    <h3 className="footer__heading">Quick Links</h3>
                    <nav className="footer__nav">
                        <Link to="/" className="footer__link" onClick={scrollToTop}>Home</Link>
                        <Link to="/menu" className="footer__link" onClick={scrollToTop}>View Menu</Link>
                        <Link to="/about" className="footer__link" onClick={scrollToTop}>About Us</Link>
                    </nav>
                </div>
                
                <div className="footer__section">
                    <h3 className="footer__heading">Newsletter</h3>
                    <div className="footer__newsletter">
                        <input 
                            type="email" 
                            placeholder="Your email address" 
                            className="footer__input"
                        />
                        <button className="footer__button">Subscribe</button>
                    </div>
                </div>
                
                <div className="footer__section">
                    <h3 className="footer__heading">Follow Us</h3>
                    <div className="footer__social">
                        <a href="#" className="footer__social-link" aria-label="Facebook">
                            <FaFacebook size={24} />
                        </a>
                        <a href="#" className="footer__social-link" aria-label="Twitter">
                            <FaTwitter size={24} />
                        </a>
                        <a href="#" className="footer__social-link" aria-label="Instagram">
                            <FaInstagram size={24} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}  

export default Footer;