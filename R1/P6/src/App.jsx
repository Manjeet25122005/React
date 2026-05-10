import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LogoutBtn from './comonents/LogoutBtn';
import LoginBtn from './comonents/LogBtn';

function App() {
  const[isLoggedIn, serLoggedIn] = useState(true);

  if(!isLoggedIn) {
    return (
      <LoginBtn/>
    )
  }

  return(
     <div>
      <h1>Welcome EveryOne</h1>
      <div>
        {isLoggedIn && <LogoutBtn/>}
      </div>
     </div>
  )


  {/*return (
    <div>
      {isLoggedIn ? <LogoutBtn/> : <LoginBtn/>}
    </div>
  )*/}


  {/*if(isLoggedIn){
    return (
      <LogoutBtn/>
    )
  }
  else {
    return (
      <LoginBtn/>
    )
  }
}*/}


}

export default App
