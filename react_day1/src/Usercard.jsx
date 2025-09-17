import React from 'react'

const Usercard = ({ name, institute, Address, Course, avatar }) => {
  return (
      <div id="userdetails">
          <img src={avatar} alt={avatar} />
          <div id='details'>
              <h1>{name}</h1>
              <p>Institute:{institute}</p>
              <p>Address:{Address}</p>
              <p>Course:{Course}</p>
          </div>
    </div>
  )
}

export default Usercard