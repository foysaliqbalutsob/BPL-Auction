import React from 'react';

const SelectIndividualCard = ({player, removePlayer}) => {
    const handleRemove =()=>{
         removePlayer(player)

    }



    const {name,image,category} = player
    return (
        <div  className='max-w-[1280px] mx-auto mt-4'>
            <div  className='border-2 p-3 rounded-xl border-red-500 flex justify-between items-center '>
                <div className='flex items-center gap-2'>
                    <figure>
                        <img className='h-[80px] w-[80px] ' src={image} alt="" />
                    </figure>
                    <div>
                        <h2>{name}</h2>
                        <p>{category}</p>
                    </div>
                </div >
                <div  onClick={handleRemove}>
                  <img src="https://i.ibb.co.com/C5xvSPcj/delete.png" alt="" />
                </div>

            </div>
            
        </div>
    );
};

export default SelectIndividualCard;