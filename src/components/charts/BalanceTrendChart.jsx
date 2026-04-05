import React, { useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, parseISO } from 'date-fns';
import { Card } from '../ui/Card';

export const BalanceTrendChart = () => {
  const { transactions, theme } = useDashboard();

  const data = useMemo(() => {
    // Sort transactions by date ascending
    const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    // Create a running balance assuming starting at 0 or a fixed amount. Let's say 0 for simplicity.
    let balance = 0;
    const chartData = sorted.map(t => {
      if (t.type === 'income') balance += t.amount;
      else balance -= t.amount;

      return {
        date: format(parseISO(t.date), 'MMM dd'),
        rawDate: t.date,
        balance: balance
      };
    });

    // To make the chart look like a trend over the last month, we can just return the data points.
    // If there's too much data, we could group it by day, but currently it's fine.
    
    // Filter to just the unique dates to make the chart cleaner if there are multiple txs per day
    const uniqueDatesData = [];
    chartData.forEach(d => {
      const existing = uniqueDatesData.find(x => x.date === d.date);
      if (existing) {
        existing.balance = d.balance; // take the latest balance for that day
      } else {
        uniqueDatesData.push(d);
      }
    });

    return uniqueDatesData.length > 0 ? uniqueDatesData : [{ date: 'Today', balance: 0 }];
  }, [transactions]);

  const textColor = theme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = theme === 'dark' ? '#334155' : '#e2e8f0';
  const primaryColor = '#0d9488';

  return (
    <Card className="p-6 h-[400px] flex flex-col">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-textMain">Balance Trend</h2>
        <p className="text-sm text-textMuted">Your running balance over time</p>
      </div>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={primaryColor} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={primaryColor} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
            <XAxis dataKey="date" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke={textColor} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
            <Tooltip 
              contentStyle={{ backgroundColor: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${gridColor}`, borderRadius: '8px' }}
              itemStyle={{ color: primaryColor, fontWeight: 'bold' }}
              formatter={(value) => [`$${value.toFixed(2)}`, 'Balance']}
            />
            <Area type="monotone" dataKey="balance" stroke={primaryColor} strokeWidth={2} fillOpacity={1} fill="url(#colorBalance)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
