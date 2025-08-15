import React, { useState, useContext, useEffect } from "react";
import Navbar from "../components/Navbar";
import FoodMenu from "../components/FoodMenu";
import { food_items } from "../food";
import { DataContext } from "../context/UserContext";
import FoodList from "../components/FoodList"

function Home() {
  
  const { input,selectedCategory } = useContext(DataContext);
  const [filteredItems, setFilteredItems] = useState(food_items);


  useEffect(() => {
    const updatedItems = food_items.filter((item) => {
      return (
        (selectedCategory === "All" || item.food_category === selectedCategory) &&
        item.food_name.toLowerCase().includes(input.toLowerCase()) // Filter by search
      );
    });

    setFilteredItems(updatedItems);
  }, [input, selectedCategory]);

  return (
    <div>
      <Navbar />
      <FoodMenu/>
      <FoodList filteredItems={filteredItems}/>
      
      </div>
      );
}

  export default Home;
