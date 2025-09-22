import React from 'react';
import SelectIndividualCard from './SelectIndividualCard';

const SelectPlayer = ({myPlayer,removePlayer}) => {
    console.log(myPlayer)
    return (
        <div>
            {
                myPlayer.map(player =><SelectIndividualCard player ={player } removePlayer={removePlayer} ></SelectIndividualCard>)
            }
        </div>
    );
};

export default SelectPlayer;