import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import play_icon from '../../assets/play-icon.svg'
import info_icon from '../../assets/info-icon.svg'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'

function Home() {
  //  Create a state variable to hold the dynamic banner movie data
  const [bannerMovie, setBannerMovie] = useState(null);
  const navigate = useNavigate();

  //  Reuse your working TMDB credentials to fetch a dynamic movie for the hero section
  useEffect(() => {
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMjdiOTk1OTI3ZDYzYjMzYTdjNDY4NmQwOGNmOTk1NiIsIm5iZiI6MTc4MzAwOTgxNi43NzUsInN1YiI6IjZhNDY5MjE4MGQwOThlOGMwMWZiM2I3OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.AdefLUKyWRN3JhoHTNpRYQ5wjNXy8LERo7yh6FeQy48'
      }
    };

    // Fetch the "now_playing" movies to grab a valid backdrop image and ID
    fetch('https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1', options)
      .then(res => res.json())
      .then(res => {
        if (res.results && res.results.length > 0) {
          // We pick the first movie from the results array to feature as the top banner
          setBannerMovie(res.results[0]);
        }
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className='home'>
        <Navbar/>
        <div className='hero'>
            {/* Render the backdrop image dynamically using TMDB image path hosting */}
            <img 
              src={bannerMovie ? `https://image.tmdb.org/t/p/original/${bannerMovie.backdrop_path}` : ''} 
              alt={bannerMovie?.original_title || "Banner"} 
              className='banner-img'
            />
            <div className="hero-caption">
                {/*  Display the movie's actual title dynamically */}
                <h1 style={{ fontSize: "3.5rem", marginBottom: "15px", fontWeight: "800" }}>
                  {bannerMovie?.original_title}
                </h1>

                {/* Display the movie's actual synopsis summary overview text */}
                <p>{bannerMovie?.overview}</p> 
                
                <div className='hero-btns'>
                    {}
                    <button 
                      className='btn'
                      onClick={() => bannerMovie && navigate(`/player/${bannerMovie.id}`)}
                    >
                      <img src={play_icon} alt="" />Play
                    </button>
                    <button className='btn dark-btn'><img src={info_icon} alt="" />More Info</button>
                </div>
            </div>
            <div className='title-cards'>
            <TitleCards/>
            </div>
        </div>

        <div className="more-cards">
            <TitleCards title={"Blockbuster Movies"} category={'top_rated'}/>
            <TitleCards title={"Only on Netflix"} category={'popular'}/>
            <TitleCards title={"Upcoming"} category={'upcoming'}/>
            <TitleCards title={"Top Picks for You"} category={'now_playing'}/>
        </div>
        <Footer/>
    </div>
  )
}

export default Home