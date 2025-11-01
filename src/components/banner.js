import React from 'react';


function Banner() {
    return(
        <div className="banner">
            <div className="banner__text">
                <h2>FILL YOUR CUP</h2>
                <p>Discover our premium selection of coffees and pastries</p>
            </div>
            <div className="banner__image">
                <img src="/images\Creamy_Cafe_Latte_Vanilla.png" alt="Coffee Banner" className="banner__image-content" />
            </div>
        </div>
    )
}

export default Banner;