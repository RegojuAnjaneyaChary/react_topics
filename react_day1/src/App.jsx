import React from 'react'
import { useState } from 'react';
import Usercard from './Usercard';
import './App.css'


const App = () => {
  const [isVisible, setIsVisible] = useState(true);
  const user = {
    name: "Anjaneya Chary",
    institute: "10000 coders",
    Address: "KPHB",
    Course: "MERN STACK",
    avatar:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHUndSzxcF1UbSXX3bVILVaUbSIhoc_GEA8g&s"
  }
  return (
    <div id='visible'>
      <button onClick ={() => setIsVisible(!isVisible) }>
      {isVisible ? "Hide User":"Show User"}
      
    </button>
     
    { isVisible && <Usercard {...user} />}

    </div>
  )
}

export default App