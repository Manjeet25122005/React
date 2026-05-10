
import Usercard from "./assets/components/Usercard";
import "./App.css";

import m1 from "./assets/m1.png"
import m2 from "./assets/m2.png"
import m3 from "./assets/m3.png"

function App() {
  return (
    
      <div className="containor">
        <Usercard name="Manjeet" age="22" image = {m1}  style = {{"border-radius":"20px"}} />
        <Usercard name="Sandeep" age="21" image ={m2}/>
        <Usercard name="Ranjeet" age="23" image={m3} />
      </div>
   
  )
}
export default App
