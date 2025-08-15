import React from 'react'
import Card from "../components/Card";

function FoodList({filteredItems}) {
  return (
    <div>
    {filteredItems.length > 0 ? (
        <div className="flex flex-wrap gap-10 mx-auto justify-center mt-10">
          {filteredItems.map((item, index) => (
            <Card
              key={index}
              id={item.id}
              food_name={item.food_name}
              food_image={item.food_image}
              food_type={item.food_type}
              food_price={item.price}
            />
          ))}
        </div>
      ) : (
        <p className="text-3xl text-red-700 text-center mt-10">
          No Item Found In This Category
        </p>
      )}
       
       </div>
  )
}

export default FoodList