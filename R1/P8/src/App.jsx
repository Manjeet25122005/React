

import './App.css'
import { useEffect, useState } from 'react'
import LoggerComponent from './components/LoggerComponent'
import TimeComponent from './components/TimerComponent'
import DataFetcher from './components/DataFetcher'
import ResizeComponent from './components/ResizeComponent'
import MultiElementComponent from './components/MultiElementComponent'

function App() {

  /*const[count, setCount] = useState(0);
  const[total, setTotal] = useState(1);

  function handleClick(){
    setCount(count+1);
  }
  function handleTotal(){
    setTotal(total+1);
  }*/

// Variation 1    runs on every render
/*  useEffect(() => {
    alert("I will run on each render")
  }) */

    // Variation 2   only runs in FIrst render
   /* useEffect(() => {
      alert(" i will run one render")
    }, []) */

    //Variation  3 
    /*useEffect(()=> {
      alert(" I will run every time when count is updated")
    }, [count]) */

    // Variation 4 multiple dependencies
    /*useEffect(()=> {
      alert("I will run every time when count or total is updated")
    },[count, total]) */

    //Variation 5    iss bar baarlet's add a cleanup function
    /*useEffect(() =>{
      alert("Count is updated")
      return() => {
        alert("count is unmounted from UI")
      }
    }, [count]) */


  return (
   <div>

    <MultiElementComponent/>
    {/*<ResizeComponent/>*/}
    {/*<DataFetcher/> */}
    {/*<TimeComponent/> */}

     {/*<LoggerComponent/>*/}


      {/*<button onClick={handleClick}>
        Click Me
      </button>
      <br />
      Count is: {count}
      <br />
      <button onClick={handleTotal}>
        Click Me2
      </button>
      <br />
      Count is: {total} */}
   </div>
  )
}

export default App
