import { useState } from "react";

function AddExpense({ onSaveExpense }) {
  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseCategory, setExpenseCategory] = useState("Food");

  const submitExpense = (e) => {
    e.preventDefault();

    const expenseObject = {
      id: Math.random().toString(),
      title: expenseTitle,
      amount: expenseAmount,
      category: expenseCategory,
    };

    onSaveExpense(expenseObject);

    setExpenseTitle("");
    setExpenseAmount("");
  };

  return (
    <form onSubmit={submitExpense}>
      <input
        type="text"
        placeholder="Enter title"
        value={expenseTitle}
        onChange={(e) => setExpenseTitle(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Enter amount"
        value={expenseAmount}
        onChange={(e) => setExpenseAmount(e.target.value)}
        required
      />

      <select
        value={expenseCategory}
        onChange={(e) => setExpenseCategory(e.target.value)}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>

      <button>Add</button>
    </form>
  );
}

export default AddExpense;
