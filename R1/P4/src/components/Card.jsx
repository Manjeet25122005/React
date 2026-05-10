import React, {useState} from 'react'
import './Card.css'

const Card = ({children}) => {
  return (
    <div className='containor'>
        {children}
    </div>
  )
}

export default Card
