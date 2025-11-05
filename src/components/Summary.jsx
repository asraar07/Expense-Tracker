import React from "react";

const Summary = ({ transactions }) => {
  const amounts = transactions.map((t) => t.amount);

  const income = amounts
    .filter((a) => a > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);

  const expense = (
    amounts.filter((a) => a < 0).reduce((acc, item) => acc + item, 0) * -1
  ).toFixed(2);

  const balance = (amounts.reduce((acc, item) => acc + item, 0)).toFixed(2);

  return (
    <div className="bg-gray-100 p-4 rounded mb-4">
      <h2 className="text-xl font-semibold text-center mb-2">Your Balance</h2>
      <h3 className="text-2xl font-bold text-center mb-4">${balance}</h3>
      <div className="flex justify-around">
        <div>
          <h4 className="font-semibold text-green-600">Income</h4>
          <p>${income}</p>
        </div>
        <div>
          <h4 className="font-semibold text-red-600">Expense</h4>
          <p>${expense}</p>
        </div>
      </div>
    </div>
  );
};

export default Summary;
