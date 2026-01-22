function ExpenseItems({ items, onDeleteItem }) {
  if (items.length === 0) {
    return <p>No expense records available.</p>;
  }

  return (
    <ul>
      {items.map((data) => (
        <li key={data.id}>
          {data.title} | ₹{data.amount} | {data.category}
          <button
            onClick={() => onDeleteItem(data.id)}
            style={{ marginLeft: "8px" }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseItems;
