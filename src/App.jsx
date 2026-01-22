import { useState } from "react";
import AddExpense from "./AddExpense";
import ExpenseItems from "./ExpenseItems";
import CategorySelect from "./CategorySelect";

function App() {
  const [expenseData, setExpenseData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const storeExpense = (newItem) => {
    setExpenseData((prevData) => [...prevData, newItem]);
  };

  const removeExpense = (itemId) => {
    setExpenseData((prevData) =>
      prevData.filter((item) => item.id !== itemId)
    );
  };

  const visibleExpenses =
    selectedCategory === "All"
      ? expenseData
      : expenseData.filter(
          (item) => item.category === selectedCategory
        );

  const totalSpent = visibleExpenses.reduce(
    (acc, item) => acc + parseFloat(item.amount),
    0
  );

  return (
    <div style={{ padding: "20px", width: "420px" }}>
      <h2>Personal Expense Tracker</h2>

      <AddExpense onSaveExpense={storeExpense} />
      <CategorySelect onCategoryChange={setSelectedCategory} />

      <h3>Total Amount: ₹{totalSpent}</h3>

      <ExpenseItems
        items={visibleExpenses}
        onDeleteItem={removeExpense}
      />
    </div>
  );
}

export default App;