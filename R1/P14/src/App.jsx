import { useMemo, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState(0);

  function expensiveTask(num){
    console.log("Inside expensive Task");
    for(let i=0; i<100000000; i++){}
    return num*2;
  }
  let doubleValue = useMemo(() => expensiveTask(input), [input])

  return (
    <div>
      <button onClick={() => setCount(count+1) }>Increment</button>
      <div>
        Count: {count}
      </div>

      <input 
       type="number"
       placeholder='Enter Here'
       value={input}
       onChange={(e) => setInput(e.target.value)} />

      <div>
        Double: {doubleValue}
      </div>
    </div>
  )
}

export default App
