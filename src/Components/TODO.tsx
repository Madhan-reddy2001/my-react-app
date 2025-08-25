import { useState } from "react";
const TODO = () => {
  const [currentValue, setInputValue] = useState("");
  const [targetValue, setAddedTexts] = useState([]);
  const storevalue = () => {
    if (currentValue.trim() !== "") {
      setAddedTexts([...targetValue, currentValue]);
      setInputValue("");
    }
  };
  const deleteTodo = (index) => {
    const updateList=targetValue.filter((item,i)=> i!=index);
  

    setAddedTexts(updateList);
  };

  return (
    <div>
      <h1 className="text-center text-danger">TODO LSIT APP</h1>
      <div className="d-flex justify-content-center mt-5 ">
        <input
          type="text"
          name="username"
          id="username"
          placeholder="Enter your username"
          value={currentValue}
          onChange={(e) => setInputValue(e.target.value)}
        ></input>
        <button
          type="button"
          className="btn btn-primary ms-2"
          onClick={storevalue}
        >
          Click to add
        </button>
      </div>
      <div className="d-flex flex-column align-items-center mt-4">
        {targetValue.map((task, index) => (
          <div className="d-flex align-items-center mb-2 " key={index}>
            <p key={index}>{task}</p>
            <button
              type="button"
              className="btn btn-danger ms-2"
              onClick={()=>deleteTodo(index)}
            >
              Delete
            </button>
          </div>
          
        ))}
        
      </div>
      
    </div>
  );
};

export default TODO;
