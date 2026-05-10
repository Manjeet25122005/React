import { useState } from 'react'
import './App.css'
import Usercard from './component/Usercard'
import Usercard1 from './component/Usercard1'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='containor'>
      <h1 className='head'> GIF CREATION</h1>
      <div className='co'>
        <Usercard/>
      </div>
    </div>
  )
}

export default App
