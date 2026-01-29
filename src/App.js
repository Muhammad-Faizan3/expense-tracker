import React, { useState, useEffect, useMemo, useCallback } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);

  // Fake API se data lana
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then(res => res.json())
      .then(data => {
        const formatted = data.map(item => ({
          id: item.id,
          title: item.title.substring(0, 10),
          amount: Math.floor(Math.random() * 500) + 50
        }));
        setExpenses(formatted);
      });
  }, []);

  const addExpense = useCallback((expense) => {
    setExpenses(prev => [...prev, expense]);
  }, []);

  const deleteExpense = useCallback((id) => {
    setExpenses(prev => prev.filter(exp => exp.id !== id));
  }, []);

  const totalAmount = useMemo(() => {
    return expenses.reduce((sum, exp) => sum + exp.amount, 0);
  }, [expenses]);

  return (
    <div className="container">
      <h1>💸 Expense Tracker</h1>
      <ExpenseForm addExpense={addExpense} />
      <h2>Total: ${totalAmount}</h2>
      <ExpenseList expenses={expenses} deleteExpense={deleteExpense} />
    </div>
  );
}

export default App;
