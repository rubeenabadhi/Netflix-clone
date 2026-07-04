import React, { useRef, useEffect, useState } from 'react';
import './TitleCards.css';
import { Link } from 'react-router-dom';

function TitleCards({ title, category }) {
    const [apiData, setApiData] = useState([]);
    const cardsRef = useRef();

    useEffect(() => {
        const options = {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMjdiOTk1OTI3ZDYzYjMzYTdjNDY4NmQwOGNmOTk1NiIsIm5iZiI6MTc4MzAwOTgxNi43NzUsInN1YiI6IjZhNDY5MjE4MGQwOThlOGMwMWZiM2I3OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.AdefLUKyWRN3JhoHTNpRYQ5wjNXy8LERo7yh6FeQy48'
            }
        };

        const handleWheel = (event) => {
            event.preventDefault();
            if (cardsRef.current) {
                cardsRef.current.scrollLeft += event.deltaY;
            }
        };

        fetch(`https://api.themoviedb.org/3/movie/${category ? category : 'now_playing'}?language=en-US&page=1`, options)
            .then(res => res.json())
            .then(res => {
                if (res.results) {
                    setApiData(res.results);
                }
            })
            .catch(err => console.error(err));

        const currentRef = cardsRef.current;
        if (currentRef) {
            currentRef.addEventListener('wheel', handleWheel, { passive: false });
        }

        return () => {
            if (currentRef) {
                currentRef.removeEventListener('wheel', handleWheel);
            }
        };
    }, [category]);

    return (
        <div className='title-cards'>
            <h2>{title ? title : "Popular on Netflix"}</h2>
            <div className="card-list" ref={cardsRef}>
                {apiData.map((card, index) => {
                    return (
                        <Link to={`/player/${card.id}`} className="card" key={index}>
                            <img src={`https://image.tmdb.org/t/p/w500/${card.backdrop_path}`} alt={card.original_title || card.name} />
                            
                            {/* SVG Play Button overlaying the center of the card */}
                            <div className="play-button-overlay">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M8 5v14l11-7z"/>
                                </svg>
                            </div>
                            
                            <p>{card.original_title}</p>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}

export default TitleCards;