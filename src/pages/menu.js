import React from "react";
import hotdrinksData from "../data/hot-drinks";
import softdrinksData from "../data/softdrinks";
import dessertData from "../data/dessert";

// Helper function to process menu items with correct image paths
const processMenuItems = (items) => {
  return items.map(item => ({
    ...item,
    // Remove the '../assets/' prefix as we'll serve from public folder
    image: item.image.replace('../assets/', '/assets/')
  }));
};

const hotdrinks = processMenuItems(hotdrinksData);
const softdrinks = processMenuItems(softdrinksData);
const Dessert = processMenuItems(dessertData);


function Menu() {
    return (
        <div className="menu-page">
            <h1>Our Menu</h1>
            <div className="menu-section">
                <h3>Hot Drinks</h3>
                <div className="menu-list">
                    {hotdrinks.map((hotdrinks, index) => (
                        <div key={index} className="menu-item">
                            <img src={hotdrinks.image} alt={hotdrinks.name} />
                            <h4>{hotdrinks.name}</h4>
                            <h4>{hotdrinks.price}</h4>
                        </div>
                    ))}
                </div>
                <div className="menu-list">
                    <h3>Soft Drinks</h3>
                    {softdrinks.map((softdrinks, index) => (
                        <div key={index} className="menu-item">
                            <img src={softdrinks.image} alt={softdrinks.name} />
                            <h4>{softdrinks.name}</h4>
                            <h5>{softdrinks.price}</h5>
                        </div>
                    ))}

                </div>
                <div className="menu-list">
                    <h3>Desserts & Pastries</h3>
                    {Dessert.map((Dessert, index) => (
                        <div key={index} className="menu-item">
                            <img src={Dessert.image} alt={Dessert.name} />
                            <h4>{Dessert.name}</h4>
                            <h5>{Dessert.price}</h5>
                        </div>
                    ))}

                </div>
            </div>
        </div>
    )
}

export default Menu;

