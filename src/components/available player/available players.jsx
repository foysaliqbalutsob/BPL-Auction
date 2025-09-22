import React, { use } from 'react';

import SinglePlayer from './SinglePlayer';


const AvailablePlayers  = ({playersPromise, setAvailableBalance,availableBalance,setMyPlayer,myPlayer}) => {

    const PlayersData = use(playersPromise)
    // console.log(PlayersData);


    return (
        <div className=" max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" >
           

            {
                PlayersData.map(player=><SinglePlayer setAvailableBalance={setAvailableBalance}
                    availableBalance={availableBalance}
                    setMyPlayer={setMyPlayer}
                    myPlayer ={myPlayer}
                     player= {player}></SinglePlayer>)
                
                
            }

            
                
            
            



      
            
        </div>
    );
};

export default AvailablePlayers ;