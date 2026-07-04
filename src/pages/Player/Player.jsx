import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/backarrow-icon.png'
import { useNavigate, useParams } from 'react-router-dom'

function Player() {
  const navigate=useNavigate();
  const {id}=useParams();
  const [apiData,setApiData]=useState({
    name:'',
    key:'',
    published_at:'',
    type:''
  })
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMjdiOTk1OTI3ZDYzYjMzYTdjNDY4NmQwOGNmOTk1NiIsIm5iZiI6MTc4MzAwOTgxNi43NzUsInN1YiI6IjZhNDY5MjE4MGQwOThlOGMwMWZiM2I3OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.AdefLUKyWRN3JhoHTNpRYQ5wjNXy8LERo7yh6FeQy48'
  }
};
useEffect(()=>{
  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => {
        if (res.results && res.results.length > 0) {
          setApiData(res.results[0]);
        }
      })
    .catch(err => console.error(err));
  },[])


  return (
    <div className='player'>
      <img src={back_arrow_icon} onClick={()=>{navigate(-2)}} alt="" />
      <iframe width='90%' height='90%'
      src={`https://www.youtube.com/embed/${apiData.key}`} title='trailer' frameBorder='0'
      allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player
