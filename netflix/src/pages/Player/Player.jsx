import React, {useEffect , useState} from 'react';
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png';
import {useNavigate, useParams} from "react-router-dom";

const Player = () => {

    const {id}= useParams();
    const navigate = useNavigate();

    const [apiData, setApiData] = useState({
        name:'',
        key:'',
        published_at:'',
        type:''
    })

    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NTdiZTRlZTkwNDdkNDEzMzdiNWYzNDM2NzhmZjU3NyIsIm5iZiI6MTc2MDQyMzkxNC41NzMsInN1YiI6IjY4ZWRlZmVhNDIyODExYmM5Yzc4NTQxZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.NXD7-17Cq2DFvqLwCvQI8Jr2nU6Km3u3AEkThhQ6OiY'
        }
    };
    useEffect(() => {
            fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
            .then(res => res.json())
            .then(res =>setApiData(res.results[0]))
            .catch(err => console.error(err));

    },[])




    return (
        <div className='player relative h-screen w-full  flex flex-col items-center justify-center bg-black !p-8'>
           <img className='absolute top-6 left-6 w-12 cursor-pointer' src={back_arrow_icon} alt='Back' onClick={() => navigate(-2)} />
            <iframe className='rounded-xlshadow-lg w-[80%] h-[70vh] max-w-5xl'
                    src={`https://www.youtube.com/embed/${apiData.key}  `}
                    title='trailer' frameBorder='0'
                    allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'>
            </iframe>
            <div className='player-info flex  justify-between w-[80%] max-w-5xl text-white mt-6 text-lg'>
                <p>{apiData.published_at.slice(0,10)}</p>
                <p>{apiData.name}</p>
                <p>{apiData.type}</p>

            </div>
        </div>
    );
};

export default Player;
