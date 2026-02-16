import React, { useState } from "react";

const ExpensePage = () => {
  const [expenses, setExpenses] = useState([]);
  const [expenseCategory, setExpenseCategory] = useState("");
  const [amount, setAmount] = useState("");

  const handleAddExpense = () => {
    if (expenseCategory && amount) {
      setExpenses([...expenses, { category: expenseCategory, amount: parseFloat(amount) }]);
      setExpenseCategory("");
      setAmount("");
    }
  };

  const handleDeleteExpense = (index) => {
    setExpenses(expenses.filter((_, i) => i !== index));
  };

  const totalExpenses = expenses.reduce((total, expense) => total + expense.amount, 0);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Manage Expenses</h1>

      <div className="bg-white p-4 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4">Add Expense</h2>
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Expense Category (e.g., Rent)"
            value={expenseCategory}
            onChange={(e) => setExpenseCategory(e.target.value)}
            className="border p-2 rounded"
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="border p-2 rounded"
          />
          <button
            onClick={handleAddExpense}
            className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          >
            Add Expense
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Expense List</h2>
        {expenses.length > 0 ? (
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-gray-300 p-2">Category</th>
                <th className="border border-gray-300 p-2">Amount</th>
                <th className="border border-gray-300 p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense, index) => (
                <tr key={index}>
                  <td className="border border-gray-300 p-2">{expense.category}</td>
                  <td className="border border-gray-300 p-2">${expense.amount.toFixed(2)}</td>
                  <td className="border border-gray-300 p-2">
                    <button
                      onClick={() => handleDeleteExpense(index)}
                      className="bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-600">No expenses added yet.</p>
        )}
        <div className="mt-4 font-bold text-lg">Total Expenses: ${totalExpenses.toFixed(2)}</div>
      </div>
    </div>
  );
};

export default ExpensePage;
