import { useState } from "react";

export default function ExpenseTracker() {
  const [useForm, UpdateForm] = useState(false);
  const [expenseType, updateExpensetype] = useState("");
  const [expenseAmount, updateExpenseamount] = useState("");

  const handleAddExpense=()=>{
    if(expenseType&&expenseAmount)
    {
        updateExpensetype('');
        updateExpenseamount('');
        UpdateForm(false);
    }
  }
  return (
    <div>
      <button onClick={() => UpdateForm(true)}>Add expense</button>
      
      {useForm && (
        <>
          <input
            type="text"
            value={expenseType}
            onChange={(e) => updateExpensetype(e.target.value)}
          />
          <input
            type="number"
            value={expenseAmount}
            onChange={(e) => updateExpenseamount(e.target.value)}
          />
          <button onClick={handleAddExpense}>confirm expenses</button>
        </>
      )}
    </div>
  );
}
