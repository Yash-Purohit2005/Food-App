import React from 'react'
import Home from './page/Home'
import UserContext from './context/UserContext'
function App() {
  return (
    <UserContext>
      <Home/>
    </UserContext>
      
  )
}

export default App