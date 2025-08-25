import { useState } from "react";

const Counter = () => {
  const [currentValue, setCurrentValue] = useState([0, 0]);

  const increment = (index) => {
    const newCounters=[...currentValue];
    newCounters[index]+=1;
    setCurrentValue(newCounters) ;
  };

  const decrement = (index) => {
    const newCounters=[...currentValue];
    if(newCounters[index]>0){
    newCounters[index]-=1;
    }
    setCurrentValue(newCounters) ;
  };
  const addCounter = () => {
  setCurrentValue([...currentValue, 0]);
};

  return (
    <div>
      {currentValue.map((value,index) => (
        <div key={index}>
          <h1>
            Counters{index + 1}:{value}
          </h1>
          <button onClick={() => increment(index)}>Increment</button>
          <button onClick={() => decrement(index)}>Decrement</button>
        </div>
      ))}
      <button onClick={addCounter}>Add Counter</button>
    </div>
  );
};

export default Counter;
