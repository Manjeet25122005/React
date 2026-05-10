import { useState } from 'react'


import './App.css'
import { useEffect } from 'react';
import { useRef } from 'react';

function App() {

  const [time, setTime] = useState(0);
  let timeRef = useRef(null);

  function startTimer(){
    timeRef.current = setInterval(() => {
      setTime(time => time+1)
    }, 1000);
  }
  function stopTimer(){
    clearInterval(timeRef.current);
    timeRef.current=null;
  }
  function resetTimer(){
    startTimer();
    setTime(0);
  }


  /*
 const [count, setCount] = useState(0);
  let val = useRef(0);
  let btnref = useRef();

  function handleIncrement(){
    val.current = val.current+1;
    console.log("Value of val", val.current);
    setCount(count+1);
  }

  function changeColor(){
    btnref.current.style.backgroundColor = "red";
  }


  useEffect(() => {
    console.log("Mai firse se render ho raha hu");
  })
    */

  return (
    <div>
      <h1>Stopwatch: {time} seconds</h1>
      <button onClick={startTimer}>
        Start
      </button>
      <br /><br />
      <button onClick={stopTimer}>
        Stop
      </button>
      <br /><br />
      <button onClick={resetTimer}>
        Reset
      </button>




      {/*<button 
      ref={btnref}
       onClick={handleIncrement}> Increment</button>
      <br />
      <br />
      <button onClick={changeColor}>
        Change color of 1st Button
      </button>
      <div>
        Count: {count}
      </div>*/}
    </div>
  )
}

export default App
