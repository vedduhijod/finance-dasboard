import React, { useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Card } from '../ui/Card';

const COLORS = ['#0d9488', '#3b82f6', '#f59e0b', '#ef4444', '#10b981', '#f97316', '#06b6d4', '#14b8a6'];

export const SpendingBreakdownChart = () => {
  const { transactions, theme } = useDashboard();

  const data = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const grouped = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

    return Object.entries(grouped)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const textColor = theme === 'dark' ? '#f8fafc' : '#0f172a';
  const gridColor = theme === 'dark' ? '#334155' : '#e2e8f0';

  return (
    <Card className="p-6 h-[400px] flex flex-col">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-textMain">Spending Breakdown</h2>
        <p className="text-sm text-textMuted">Where your money goes</p>
      </div>
      
      {data.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-textMuted">
          No expense data available
        </div>
      ) : (
        <div className="flex-1 w-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${gridColor}`, borderRadius: '8px' }}
                itemStyle={{ color: textColor, fontWeight: 'bold' }}
                formatter={(value) => [`$${value.toFixed(2)}`, 'Spent']}
              />
              <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '12px', color: textColor }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
};
