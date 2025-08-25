import  { useState } from 'react'

const ClickEvent = () => {
    const [Value,NewValue]=useState(0);
    const increment=() =>{
        NewValue(Value+1);
    }
    const decrement= () =>{
        NewValue(Value-1);
    }
  return (
    <div>
      <h1>{Value}</h1>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  )
}

export default ClickEvent
