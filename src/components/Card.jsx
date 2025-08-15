import React from 'react'
import { useSelector, useDispatch } from "react-redux";
import { AddItem } from '../redux/createSlice';


function Card({id,food_name,food_image,food_type,food_price}) {
  
  const dispatch = useDispatch();
  const items = useSelector((state)=>state.cart)
  console.log(items);
  return (
   
    <div className="w-full sm:w-[360px] max-w-md h-auto flex flex-col border-2 border-white mt-6 mx-auto px-4 py-6 shadow-lg rounded-xl bg-white">
    <div className="mb-4">
      <img className="w-full h-[220px] object-cover rounded-md" src={food_image} alt={food_name} />
    </div>
  
    <div>
      <h2 className="font-serif text-2xl sm:text-3xl font-bold">{food_name}</h2>
  
      <div className="flex justify-between items-center mt-3 mb-4">
        <div className="flex gap-2 text-lg sm:text-xl text-red-500">
          <span>Rs</span>
          <span>{food_price}/-</span>
        </div>
        <span className="font-serif text-lg sm:text-xl text-green-600">{food_type}</span>
      </div>
    </div>
  
    <button onClick={()=>dispatch(AddItem({id,food_name,food_image,food_price,}))} className="w-full border-2 bg-green-200 py-2 rounded-xl text-lg sm:text-xl font-serif hover:bg-green-300 transition duration-300">
      Add to Cart
    </button>
  </div>
  
  )
}

export default Card