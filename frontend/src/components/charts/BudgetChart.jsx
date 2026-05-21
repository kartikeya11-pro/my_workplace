import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const BudgetChart = ({ budget, expenses }) => {
  const data = [
    { name: 'Used', value: expenses },
    { name: 'Remaining', value: Math.max(budget - expenses, 0) },
  ];

  const COLORS = ['#e8590c', '#d9e2ec']; // Brand Orange and Brand Blue-100

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex justify-center flex-col items-center">
        <p className="text-2xl font-bold text-brand-blue-900">${expenses.toLocaleString()}</p>
        <p className="text-sm text-gray-500">Total Spent of ${budget.toLocaleString()}</p>
      </div>
    </div>
  );
};

export default BudgetChart;
