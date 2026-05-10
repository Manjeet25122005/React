import { useState } from 'react'
import './App.css'
import Card from './components/Card'
import Button from './components/Button'

function App() {
  const[count, setCount] = useState(0);
  function handleClick(){
    setCount(count+1);
  }

  return (
    <>
        <Button incrementCount = {handleClick} text ="Click Me" >
          <h1> {count} </h1>
          </Button>

      {/*<Card name ="Manjeet Rajak" >
        <h1>Best Web Dev</h1>
        <p>Trying to be consistent</p>
        <p> Faadu Insaan</p>
        </Card>
        <Card children ="mai ek children hu" >
          Hello ji kaise ho
        </Card>
        <Card children ="Mai ek children hu" ></Card> */}
    </>
  )
}

export default App
