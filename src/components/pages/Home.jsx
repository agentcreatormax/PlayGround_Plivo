import React from 'react';
import '../styles/Home.css';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  
  const navigate=useNavigate();

  const NavToStopwatch = () =>{
    navigate('/stopwatch');
  };

  const NavToTimer = ()=>{
    navigate('/timer');
  }
  return (
    <div>
      <h1 className='page'>Clock</h1>
      <div className="container">
        <button className="btns" onClick={NavToStopwatch}>StopWatch</button>
        <button className="btns" onClick={NavToTimer}>Timer</button>
      </div>
    </div>
  )
}

export default Home
