import React from "react";

const TransactionList = ({ transactions, deleteTransaction }) => {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">History</h2>
      <ul>
        {transactions.map((t) => (
          <li
            key={t.id}
            className={`flex justify-between items-center p-2 border-b ${
              t.amount < 0 ? "text-red-600" : "text-green-600"
            }`}
          >
            <span>{t.text}</span>
            <div>
              <span>{t.amount < 0 ? "-" : "+"}${Math.abs(t.amount)}</span>
              <button
                onClick={() => deleteTransaction(t.id)}
                className="ml-2 text-gray-500 hover:text-black"
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionList;
