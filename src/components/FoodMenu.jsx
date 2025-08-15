import React, { useContext } from 'react'
import { Categories } from "../Category";
import { DataContext } from '../context/UserContext';
function FoodMenu() {
  
const{input,setSelectedCategory}=useContext(DataContext);

  return (
    <div>
        {!input ? (<div className="w-full max-w-[1080px] flex flex-wrap justify-center sm:justify-between mt-12 mx-auto gap-4 sm:gap-6 md:gap-10 px-4">
        {Categories.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center gap-2 px-6 py-8 shadow-md cursor-pointer rounded-lg w-[150px] sm:w-[180px] md:w-[200px] lg:w-[220px] transition-transform hover:scale-105"
            onClick={() => setSelectedCategory(item.name)}
          >
            <div>{item.icon}</div>
            <span className="font-serif text-lg sm:text-xl">{item.name}</span>
          </div>
        ))}
      </div>) : (null)}
    </div>
  )
}

export default FoodMenu