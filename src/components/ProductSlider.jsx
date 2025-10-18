import React, { useState, useEffect } from 'react';

const ProductSlider = ({ images }) => {
    const visibleImages = 6;
    const [slideIndex, setSlideIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSlideIndex(prevIndex => {
                const maxIndex = images.length - visibleImages;
                return prevIndex >= maxIndex ? 0 : prevIndex + 1;
            });
        }, 2000);

        return () => clearInterval(interval);
    }, [images.length, visibleImages]);

    const containerStyle = {
        transform: `translateX(-${(100 / images.length) * slideIndex}%)`,
        width: `${(96 / visibleImages) * images.length}%`,
        transition: 'transform 0.5s'
    };

    return (
        <div className="product-slider">
            <div className="slider-viewport">
                <div className="products" style={containerStyle}>
                    {images.map((src, index) => (
                        <img key={index} src={src} alt="" />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductSlider;