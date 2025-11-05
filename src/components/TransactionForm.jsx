import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const TransactionForm = ({ addTransaction }) => {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text || !amount) return alert("Please fill in all fields");

    const newTransaction = {
      id: uuidv4(),
      text,
      amount: parseFloat(amount)
    };

    addTransaction(newTransaction);
    setText("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-4">
      <input
        type="text"
        placeholder="Enter description"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border p-2 rounded"
      />
      <input
        type="number"
        placeholder="Enter amount (+ for income, - for expense)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="border p-2 rounded"
      />
      <button type="submit" className="bg-blue-500 text-white p-2 rounded">
        Add Transaction
      </button>
    </form>
  );
};

export default TransactionForm;
