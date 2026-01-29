import React from "react";

const ExpenseList = React.memo(({ expenses, deleteExpense }) => {
  return (
    <ul className="list">
      {expenses.map(exp => (
        <li key={exp.id} className="item">
          <span>{exp.title}</span>
          <span>${exp.amount}</span>
          <button onClick={() => deleteExpense(exp.id)}>❌</button>
        </li>
      ))}
    </ul>
  );
});

export default ExpenseList;
