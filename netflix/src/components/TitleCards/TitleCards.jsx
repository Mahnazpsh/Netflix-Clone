import React, {useEffect, useRef, useState} from 'react';
import './TitleCards.css'
import {Link} from "react-router-dom";


const TitleCards = ({title, category}) => {

    const [apiData, setApiData] = useState([]);
    const cardsRef = useRef(null);


    const options = {
        method: 'GET', headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NTdiZTRlZTkwNDdkNDEzMzdiNWYzNDM2NzhmZjU3NyIsIm5iZiI6MTc2MDQyMzkxNC41NzMsInN1YiI6IjY4ZWRlZmVhNDIyODExYmM5Yzc4NTQxZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.NXD7-17Cq2DFvqLwCvQI8Jr2nU6Km3u3AEkThhQ6OiY'
        }
    };


    const handleWheel = (e) => {
        e.preventDefault();
        cardsRef.current.scrollLeft += e.deltaY;
    }

    useEffect(() => {
        fetch(`https://api.themoviedb.org/3/movie/${category ? category : 'now_playing'}?language=en-US&page=1`, options)
            .then(res => res.json())
            .then(res => setApiData(res.results))
            .catch(err => console.error(err));

        cardsRef.current.addEventListener('wheel', handleWheel);

    }, [])

    return (<div className="max-[800px]:mt-[20px] max-[800px]:mb-0 py-2">
            <h2 className="max-[800px]:text-[20px] max-[500px]:text-[15px] mb-4 text-xl font-semibold"> {title ? title : "Popular on Netflix"}</h2>

            <div className=" title-cards flex gap-4 overflow-x-auto flex-nowrap w-full scrollbar-hide px-4 "
                 ref={cardsRef}>
                {apiData.map((card, index) => (<Link to={`/player/${card.id}`}
                                                     className="w-60 flex-shrink-0 relative max-[800px]:w-[200px] max-[500px]:w-[165px]"
                                                     key={index}>
                        <img className="block rounded cursor-pointer w-full"
                             src={card.backdrop_path ? `https://image.tmdb.org/t/p/w500${card.backdrop_path}` : "https://via.placeholder.com/300x169?text=No+Image"}/>
                        <p className="absolute bottom-0 left-0 w-full
               text-white text-sm max-[800px]:text-[12px] max-[500px]:text-[10px]
               bg-gradient-to-t from-black/70 to-transparent
               px-2 py-1 rounded-b
               truncate  ">{card.original_title}</p>
                    </Link>))}
            </div>
        </div>

    );
};

export default TitleCards;
