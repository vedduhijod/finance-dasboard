import React, { useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { Card } from '../ui/Card';
import { Brain, AlertCircle, TrendingUp } from 'lucide-react';
import { isThisMonth, isSameMonth, subMonths } from 'date-fns';

export const Insights = () => {
  const { transactions } = useDashboard();

  const insights = useMemo(() => {
    let highestCategory = { name: '', amount: 0 };
    const categoriesThisMonth = {};
    let spentThisMonth = 0;
    let spentLastMonth = 0;
    const now = new Date();
    const lastMonthRaw = subMonths(now, 1);

    transactions.forEach(t => {
      if (t.type === 'expense') {
        const date = new Date(t.date);
        if (isThisMonth(date)) {
          spentThisMonth += t.amount;
          categoriesThisMonth[t.category] = (categoriesThisMonth[t.category] || 0) + t.amount;
        } else if (isSameMonth(date, lastMonthRaw)) {
          spentLastMonth += t.amount;
        }
      }
    });

    for (const [cat, amt] of Object.entries(categoriesThisMonth)) {
      if (amt > highestCategory.amount) {
        highestCategory = { name: cat, amount: amt };
      }
    }

    const diff = spentThisMonth - spentLastMonth;
    const diffPercent = spentLastMonth === 0 ? 0 : (diff / spentLastMonth) * 100;

    return [
      {
        id: 1,
        title: 'Top Spending Category',
        desc: highestCategory.name ? `You spent $${highestCategory.amount.toFixed(2)} on ${highestCategory.name} this month.` : 'No expenses this month.',
        icon: AlertCircle,
        color: 'text-warning'
      },
      {
        id: 2,
        title: 'Monthly Comparison',
        desc: diff > 0 
          ? `You have spent $${diff.toFixed(2)} (${Math.abs(diffPercent).toFixed(1)}%) more than last month.`
          : diff < 0 
            ? `Great job! You spent $${Math.abs(diff).toFixed(2)} (${Math.abs(diffPercent).toFixed(1)}%) less than last month.`
            : 'Your spending is exactly the same as last month.',
        icon: TrendingUp,
        color: diff <= 0 ? 'text-success' : 'text-danger'
      }
    ];

  }, [transactions]);

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4 text-primary">
        <Brain size={24} />
        <h2 className="text-lg font-bold text-textMain">Smart Insights</h2>
      </div>
      <div className="space-y-4">
        {insights.map(item => {
          const Icon = item.icon;
          return (
            <div key={item.id} className="flex gap-4 items-start p-3 rounded-lg hover:bg-background transition-colors">
              <div className={`mt-0.5 ${item.color}`}>
                <Icon size={20} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-textMain">{item.title}</h4>
                <p className="text-sm text-textMuted mt-1">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
