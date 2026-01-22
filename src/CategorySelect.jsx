function CategorySelect({ onCategoryChange }) {
  return (
    <div style={{ marginTop: "12px" }}>
      <label>Select Category: </label>
      <select onChange={(e) => onCategoryChange(e.target.value)}>
        <option>All</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>
    </div>
  );
}

export default CategorySelect;
