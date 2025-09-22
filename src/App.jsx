
import { Suspense, useState } from 'react';
import './App.css'
  import { ToastContainer } from 'react-toastify';

import AvailablePlayers from './components/available player/available players'
import Navbar from './components/Navbar/Navbar'
import SelectPlayer from './components/selectplayer/selectPlayer'



const playersPromise = fetch('/players.json').then(res=> res.json());
  



function App() {
  const[toggle, setToggle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(6000000);
  const [myPlayer, setMyPlayer] = useState([]);
  // console.log(myPlayer)

  const removePlayer = (p) =>{
    const filteredData = myPlayer.filter(player =>player.id != p.id)
    console.log(filteredData);
    setMyPlayer(filteredData)
    setAvailableBalance(availableBalance + p.price)

    

  }
  





  

  return (
    <>

    <Navbar availableBalance = {availableBalance}></Navbar>
    <div className=' border-amber-900 max-w-[1280px] mx-auto flex justify-between items-center '>
      <h1 className='font-bold text-2xl'>
        {
          toggle === true ? "Available Players" :`Selected Players(${myPlayer.length}/6)`
        }
      </h1>
      <div className='flex font-bold'>
        <button onClick={()=> setToggle(true)} className={`btn rounded-l-[54px] border-r-0 ${toggle === true ? 'bg-[rgba(231,254,41,1)]': ''} `} >Available Players</button>
        <button onClick={()=> setToggle(false)} className={`btn rounded-r-[54px] border-r-0 ${toggle === false ? 'bg-[rgba(231,254,41,1)]': ''} `}>Select Players({myPlayer.length})</button>
      </div>

    </div>


    {
      toggle === true?  <Suspense fallback={<div className='flex border justify-center items-center'>
      <span className="loading  loading-bars loading-lg"></span>
    </div> }>
        <AvailablePlayers playersPromise={playersPromise} setAvailableBalance={setAvailableBalance} 
        availableBalance= {availableBalance}
        myPlayer={myPlayer}
        setMyPlayer ={setMyPlayer}

          ></AvailablePlayers>

    </Suspense> :  <SelectPlayer myPlayer= {myPlayer}
  removePlayer={removePlayer}
     ></SelectPlayer>
    }
    <ToastContainer></ToastContainer>



    
      

  
   
    

  



    </>
  )
}

export default App
