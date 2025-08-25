import {useState} from 'react'
import ExpenseTracker from './Expenses';

const Expensetracker = () => {
    const[userAmount,updateAmount]=useState(" ");
    const [submittedAmount, setSubmittedAmount] = useState("");
    const handleSubmit=()=>{
       setSubmittedAmount(userAmount);
       updateAmount('');
    }
  return (
    <div>
      <h2>Enter your amount</h2>
      <input
      type="number"
      value={userAmount}
      onChange={(e)=>updateAmount(e.target.value)}
      >
      </input>
      <button onClick={handleSubmit}>Add amount</button>
      <h3>User entered amount: ₹{submittedAmount}</h3>
       <ExpenseTracker/>
    </div>
  )
}

export default Expensetracker
