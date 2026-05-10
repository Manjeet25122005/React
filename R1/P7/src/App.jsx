import { useState } from 'react'
import './App.css'

function App() {
   
   function handleClick(){
    alert("I am Clicked")
   }

   function handleMousOver(){
    alert("Para k upar Mouse leke aoo")
   }

   function handleInputChange(e){
    console.log("Input me Value change hui hai", e.target.value);
   }

   function handleSubmit(e){
       e.preventDefault();
       alert(" Form Submit kar du kya");
    }

  return (
    <div>

      <button onClick={alert("mai pahle click hounga")}>
        Click me1
      </button>
      <button onClick={() => alert("mai  click hone par haa bolunga")}>
        Click me2
      </button>

      {/*<form onSubmit={handleSubmit}>
        <input type="text" onChange={handleInputChange} />
        <button type='submit'>Submit</button>
      </form> */}


      {/* <p onMouseOver={handleMousOver} style={{border : "solid black 2px"}} >
         I am a Paragraph
       </p>
      <button onClick={handleClick}>  //*() => {alert("I got clicked")}
        Click Me
      </button>  */}
    </div>
  )
}

export default App
