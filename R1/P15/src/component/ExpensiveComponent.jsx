import React, { useCallback, useEffect, useRef, useState } from 'react';

const ExpensiveComponent = () => {
    const [count, setCount]= useState(0);
    const [text, setText] = useState("");
    const previousFuntion = useRef(null);

    const expensiveCalculation = useCallback(() => {
        console.log("Running expensive calculation...");
        let result =0;
        for(let i=0; i<1000000000; i++){
            result+=i;
        }
        return result;
    }, [count]);

    useEffect(() => {
        if(previousFuntion.current){
            if(previousFuntion === expensiveCalculation){
                console.log("Funtion not re-created");
            }else{
                console.log("Funtion got Re-created");
            }
        }else{
            previousFuntion.current = expensiveCalculation;
        }
    }, [expensiveCalculation]);

  return (
    <div>
      <input 
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder='Type Something'
         />
         <p>Expensive Calculation  Result : {expensiveCalculation()}</p>
    </div>
  );
};

export default ExpensiveComponent;