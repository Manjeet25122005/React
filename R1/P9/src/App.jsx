
import { createContext, useState } from 'react'
import './App.css'
import ChildA from './components/ChildA'

//Step 1   create context
//const UserContext = createContext();
// step 2   Wrap all childs inside provider
// Step 3   pass value
// Step 4  consumer ke andae jake consujme karo

const ThemeContext = createContext();

function App() {
  //const [user, setUser] = useState({name:"Manjeet"});
    const [theme, setTheme] = useState('light');
  return (

    <ThemeContext.Provider value={{theme, setTheme}}>
      <div id='containor' style={{backgroundColor : theme==='light' ? "beige":"black"}}>
        <ChildA/>
      </div>
    </ThemeContext.Provider>

   //<div>
    //  <UserContext.Provider value={user}>
    //    <ChildA/>
    //  </UserContext.Provider>
   // </div>
  )
}

export default App
//export {UserContext}
export {ThemeContext}
