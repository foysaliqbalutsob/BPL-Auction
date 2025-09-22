import React, { useState } from 'react';
import userImg from '../../assets/user 1.png'
import countryImg from '../../assets/Vector.png'

const SinglePlayer = ({player, setAvailableBalance,availableBalance}) => {
    const [isSelected,  setIsSelected] = useState(false);

    const handleSelect = (price)=>{
        const mainPrice = availableBalance;
        if(mainPrice<price){
           alert("Not enough Coin!!")
           return;
        }
        
        setIsSelected(true);
        setAvailableBalance( availableBalance-price);
        console.log(availableBalance);

    }

    // console.log(player);
    const { name, country, price,category,image,rating} =player
    // console.log(id, name, country, price,category,image,rating);
    return (
        <div className='' >
            <div className="card bg-base-100 w-96 shadow-sm p-4">
                        <figure className='h-[300px] border w-full '>
                            <img className='h-full w-full  ' src={image} alt="Shoes"/>
                        </figure>
                        <div className="my-4  space-y-3">
                           <div className='flex  items-center'>
                            <img src={userImg} alt="" />
                             <h2 className="">{name} </h2>
                           </div>
            
                           <div className='flex  justify-between border-b border-gray-400 pb-3'>
                            <div className='flex gap-4  items-center'>
                            <img className='w-[20px] h-[20px] ' src={countryImg}alt="" />
                            <span>{country}</span>
                           </div>
                           <div>
                            <button  className='btn'>{category}</button>
                           </div>
                           </div>
            
            
                           <div className='font-bold'>
                            <span>Rating:</span>
                            <span> {rating} </span>
                           </div>
            
                           <div className=' flex justify-between'>
                        
                            <span className='font-bold'>bat left</span>
                            <span>bowl left</span>
            
                      
                           </div>
                            
            
            
            
                            <div className="card-actions justify-between items-center">
                                <p className='font-bold'>Price:{price}</p>
            
                            <button disabled={isSelected} onClick={()=> {handleSelect(price)
                                

                            }} className="btn ">{isSelected===true?"Selected":"Choose Player" }</button>
                            </div>
                        </div>
                    </div> 
            
        </div>
    );
};

export default SinglePlayer;