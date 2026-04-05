import React, { useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { Card } from '../ui/Card';
import { ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';
import { isThisMonth } from 'date-fns';

export const SummaryCards = () => {
  const { transactions } = useDashboard();

  const { totalBalance, income, expenses } = useMemo(() => {
    let bal = 0;
    let inc = 0;
    let exp = 0;

    transactions.forEach(t => {
      if (t.type === 'income') {
        bal += t.amount;
        if (isThisMonth(new Date(t.date))) inc += t.amount;
      } else {
        bal -= t.amount;
        if (isThisMonth(new Date(t.date))) exp += t.amount;
      }
    });

    return { totalBalance: bal, income: inc, expenses: exp };
  }, [transactions]);

  const cards = [
    {
      title: 'Total Balance',
      value: totalBalance,
      icon: DollarSign,
      color: 'text-primary',
      bg: 'bg-primary-light dark:bg-primary/20',
      description: 'Across all accounts'
    },
    {
      title: 'Monthly Income',
      value: income,
      icon: ArrowUpRight,
      color: 'text-success-dark dark:text-success',
      bg: 'bg-success-light dark:bg-success/20',
      description: 'Received this month'
    },
    {
      title: 'Monthly Expenses',
      value: expenses,
      icon: ArrowDownRight,
      color: 'text-danger-dark dark:text-danger',
      bg: 'bg-danger-light dark:bg-danger/20',
      description: 'Spent this month'
    }
  ];

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <Card key={idx} className="p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-textMuted">{card.title}</p>
              <div className={`p-2 rounded-lg ${card.bg}`}>
                <Icon size={20} className={card.color} />
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-bold text-textMain">{formatCurrency(card.value)}</h3>
              <p className="text-xs text-textMuted mt-1">{card.description}</p>
            </div>
          </Card>
        );
      })}
    </div>
  );
};
