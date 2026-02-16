import React, { useState } from "react";

const IncomePage = () => {
  const [incomeList, setIncomeList] = useState([]);
  const [incomeData, setIncomeData] = useState({ source: "", amount: "" });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setIncomeData({ ...incomeData, [name]: value });
  };

  const handleAddIncome = () => {
    if (incomeData.source && incomeData.amount) {
      setIncomeList([...incomeList, { ...incomeData, id: Date.now() }]);
      setIncomeData({ source: "", amount: "" });
    }
  };

  const handleDeleteIncome = (id) => {
    setIncomeList(incomeList.filter((item) => item.id !== id));
  };

  const totalIncome = incomeList.reduce((acc, curr) => acc + parseFloat(curr.amount), 0);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">فلوس انهاردة</h1>

      {/* Income Form */}
      <div className="mb-6 p-4 border border-gray-300 rounded-lg">
        <h2 className="text-xl font-semibold mb-3">اضافة فلوس</h2>
        <input
          type="text"
          name="source"
          placeholder="Income Source"
          value={incomeData.source}
          onChange={handleInputChange}
          className="w-full p-2 mb-3 border border-gray-300 rounded-lg"
        />
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={incomeData.amount}
          onChange={handleInputChange}
          className="w-full p-2 mb-3 border border-gray-300 rounded-lg"
        />
        <button
          onClick={handleAddIncome}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          اضافة
        </button>
      </div>

      {/* Income List */}
      <div>
        <h2 className="text-xl font-semibold mb-3">قائمة الفلوس</h2>
        <table className="w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">المصدر</th>
              <th className="p-2 border">الكمية</th>
              <th className="p-2 border">غيره</th>
            </tr>
          </thead>
          <tbody>
            {incomeList.map((item) => (
              <tr key={item.id}>
                <td className="p-2 border">{item.source}</td>
                <td className="p-2 border">${item.amount}</td>
                <td className="p-2 border">
                  <button
                    onClick={() => handleDeleteIncome(item.id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 font-bold text-lg">
          Total Income: ${totalIncome.toFixed(2)}
        </div>
      </div>
    </div>
  );
};

export default IncomePage;
