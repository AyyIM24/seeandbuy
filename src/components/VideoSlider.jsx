import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const VideoSlider = () => {
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(true);
    const videoRef = useRef(null);

    const [slideIndex, setSlideIndex] = useState(0);
    const images = [
        "/products/Shoes and accessories/1.avif", "/products/Shoes and accessories/2.avif",
        "/products/Shoes and accessories/3.avif", "/products/Shoes and accessories/4.avif",
        "/products/Shoes and accessories/5.avif", "/products/Shoes and accessories/7.avif",
        "/products/Shoes and accessories/8.avif", "/products/Shoes and accessories/9.avif",
        "/products/Shoes and accessories/10.avif", "/products/Shoes and accessories/11.avif",
        "/products/Shoes and accessories/12.avif",
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setSlideIndex(prevIndex => (prevIndex + 1) % images.length);
        }, 3000); // Auto-slides every 3 seconds
        return () => clearInterval(interval);
    }, [images.length]);

    const nextSlide = (e) => {
        e.preventDefault();
        setSlideIndex(prevIndex => (prevIndex + 1) % images.length);
    };

    const prevSlide = (e) => {
        e.preventDefault();
        setSlideIndex(prevIndex => (prevIndex - 1 + images.length) % images.length);
    };

    const togglePlay = () => {
        if (videoRef.current.paused) {
            videoRef.current.play();
            setIsPlaying(true);
        } else {
            videoRef.current.pause();
            setIsPlaying(false);
        }
    };

    const toggleMute = () => {
        videoRef.current.muted = !videoRef.current.muted;
        setIsMuted(videoRef.current.muted);
    };

    return (
        <section id="video-slider">
            <div className="container">
                <div className="slider-section">
                    <div className="slideshow-container">
                        {images.map((image, index) => (
                            <img
                                key={index}
                                className="slides"
                                src={image}
                                style={{
                                    width: '100%',
                                    display: index === slideIndex ? 'block' : 'none'
                                }}
                                alt={`Slide ${index + 1}`}
                            />
                        ))}
                        <a className="prev" onClick={prevSlide}>&#10094;</a>
                        <a className="next" onClick={nextSlide}>&#10095;</a>
                    </div>
                </div>
                <div className="center-text">
                    <h1 style={{fontSize: '40px'}}>NIKE SHOES<br/><Link to="#"><img src="/images/Extras/nike-logo-4.jpg" className="logo1" alt="" /></Link><br/> JUST DO IT </h1>
                </div>
                <div className="video-section">
                    <div className="custom-video-container">
                        <video id="myVideo" src="/images/VIDEO1.mp4" ref={videoRef} autoPlay muted loop playsInline></video>
                        <div className="custom-controls">
                            <button id="playBtn" className="control-btn" onClick={togglePlay}>
                                <span id="playIcon" style={{display: isPlaying ? 'none' : 'inline'}}>&#9654;</span>
                                <span id="pauseIcon" style={{display: isPlaying ? 'inline' : 'none'}}>&#10073;&#10073;</span>
                            </button>
                            <button id="muteBtn" className="control-btn" onClick={toggleMute}>
                                <span id="muteIcon" style={{display: isMuted ? 'inline' : 'none'}}>&#128263;</span>
                                <span id="unmuteIcon" style={{display: isMuted ? 'none' : 'inline'}}>&#128266;</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VideoSlider;