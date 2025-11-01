import React from "react";
import Navbar from "../components/navbar";
import { Link } from "react-router-dom";
import Banner from "../components/banner";
import '../App.css';

function Home() {
    return(
        <div className="home-page">
            <Navbar />
            <div className="hero" style={{
                backgroundImage: 'url("/images/home-page.jpeg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                color: 'white',
                position: 'relative',
                minHeight: '100vh',
                padding: '2rem'
            }}>
                <div style={{
                    position: 'relative',
                    zIndex: 2,
                    maxWidth: '800px',
                    margin: '0 auto',
                    padding: '2rem',
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    borderRadius: '10px'
                }}>
                    <h1 style={{
                        fontSize: '3rem',
                        marginBottom: '2rem',
                        textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)'
                    }}>SAVOR THE PERFECT BREW</h1>
                    <button style={{
                        padding: '0.8rem 2rem',
                        fontSize: '1.1rem',
                        backgroundColor: '#8B4513',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        transition: 'background-color 0.3s ease'
                    }}>
                        <Link to="/menu" style={{
                            color: 'white',
                            textDecoration: 'none',
                            fontWeight: 'bold'
                        }}>View Menu</Link>
                    </button>
                </div>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.3)',
                    zIndex: 1
                }}></div>
            </div>
            <Banner />
        </div>
    )
}

export default Home;