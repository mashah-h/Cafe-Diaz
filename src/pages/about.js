import React from "react";

function About() {
    return(
        <div className="about">
            <div className="about__content">
                <h1 className="about__title">About Us</h1>
                <div className="about__text">
                    <p>We started with a simple passion: to create a space where good coffee meets good company. From our hand-roasted beans to our freshly baked pastries, everything we serve is crafted with love and care.</p>
                    <p>Whether you're catching up with friends, working on your next big idea, or just taking a moment for yourself, Brew Haven is your cozy corner to slow down and savor life — one sip at a time.</p>
                    <p className="about__highlight">Come for the coffee, stay for the comfort.</p>
                </div>
            </div>
            <div className="about-img">
                <img src="/images/Fundo preto minimalista e arranjo de grãos de café _ Foto Premium.jpeg" alt="" />
            </div>
        </div>
    )
}

export default About;