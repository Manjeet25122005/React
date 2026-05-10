import { useCallback, useState } from 'react'
import ChildComponent from './component/ChildComponent';
import './App.css'
import ExpensiveComponent from './component/ExpensiveComponent';

function App() {
  const [count, setCount] = useState(0);

//  function handleClick(){
 //   setCount(count+1);
 // }

  const handleClick = useCallback(() => {
    setCount(count+1);
  }, [count]);

  return (
    <div>
      <div>
        <ExpensiveComponent/>
      </div>
      <div>
        Count: {count}
        <br />
        <button onClick={handleClick}>Increment</button>
      </div>
        <br /><br />
        <div>
        <ChildComponent
          buttonName="Click me"
          handleClick={handleClick} 
          />
      </div>
    </div>
  )
}

export default App
