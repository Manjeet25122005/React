import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset, incAmount } from './feature/counter/counterSlice'

function App() {

  const count = useSelector((state) => state.counter.value);
  const [amount, setAmount] = useState(0);
  const dispatch = useDispatch();

  function handleIncrement(){
    dispatch(increment());
  }

  function handleDecrement(){
    dispatch(decrement());
  }

  function handleReset(){
    dispatch(reset());
  }

  function habdlelargeIncrement(){
    dispatch(incAmount(amount));
  }

  return (
    <div className='containor'>
      <button onClick={handleIncrement}>+</button>
      <p>Count: {count} </p>
      <button onClick={handleDecrement}>-</button>
      <button onClick={handleReset}> Reset</button>
      <br />
      <br />
      <input
       type="Number"
       value={amount}
       placeholder='Enter Amount'
       onChange={(e) => setAmount(e.target.value)}
        />
        <br />
        <br />
        <button onClick={habdlelargeIncrement}>Inc By Amount</button>
    </div>
  )
}

export default App
