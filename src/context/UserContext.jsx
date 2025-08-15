import React, { useState } from 'react'
import { createContext } from 'react';

export const DataContext = createContext();
function UserContext({children}) {
    const [selectedCategory, setSelectedCategory] = useState("All");
    let [input,setInput]=useState("");
 let data={
    input,
    setInput,
    selectedCategory,
    setSelectedCategory
    }
  return (
    <div>
        <DataContext.Provider value={data}>
          {children}
        </DataContext.Provider>
       
    </div>
  )
}

export default UserContext