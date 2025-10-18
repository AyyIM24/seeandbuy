import React, { useState, useEffect } from 'react';

const HeroSlider = () => {
    const images = [
        "/images/Hero/h1.png",
        "/images/Hero/h2.jpg",
        "/images/Hero/h3.jpg",
        "/images/Hero/h4.png",
        "/images/Hero/h5.jpg",
        "/images/Hero/h6.jpg"
    ];

    const [heroIndex, setHeroIndex] = useState(0);

    // This useEffect hook handles the automatic sliding
    useEffect(() => {
        const interval = setInterval(() => {
            setHeroIndex(prevIndex => (prevIndex + 1) % images.length);
        }, 3000);

        // This is a cleanup function that runs when the component unmounts
        return () => clearInterval(interval);
    }, []); // The empty array ensures this effect runs only once

    const nextHeroSlide = () => {
        setHeroIndex((heroIndex + 1) % images.length);
    };

    const prevHeroSlide = () => {
        setHeroIndex((heroIndex - 1 + images.length) % images.length);
    };

    return (
        <div className="header-slider">
            <a href="#" className="control_prev" onClick={prevHeroSlide}>&#10094;</a>
            <a href="#" className="control_next" onClick={nextHeroSlide}>&#10095;</a>
            
            <ul>
                {images.map((image, index) => (
                    <img
                        key={index}
                        style={{
                            height: '500px', // Adjust height as needed
                            width: '100%',
                            display: index === heroIndex ? 'block' : 'none'
                        }}
                        src={image}
                        className="header-imp"
                        alt={`Slide ${index + 1}`}
                    />
                ))}
            </ul>
        </div>
    );
};

export default HeroSlider;