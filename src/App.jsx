import React from 'react';
import { DashboardProvider, useDashboard } from './context/DashboardContext';
import { DashboardLayout } from './layouts/DashboardLayout';
import { SummaryCards } from './components/dashboard/SummaryCards';
import { Insights } from './components/dashboard/Insights';
import { BalanceTrendChart } from './components/charts/BalanceTrendChart';
import { SpendingBreakdownChart } from './components/charts/SpendingBreakdownChart';
import { TransactionList } from './components/transactions/TransactionList';
import { TransactionForm } from './components/transactions/TransactionForm';

function DashboardContent() {
  const { role } = useDashboard();

  return (
    <DashboardLayout>
      <div className="mb-2">
        <h2 className="text-2xl font-bold tracking-tight text-textMain">Overview</h2>
        <p className="text-textMuted">Welcome back, here's your financial summary.</p>
      </div>

      <SummaryCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-1 lg:col-span-2">
          <BalanceTrendChart />
        </div>
        <div className="col-span-1">
          <SpendingBreakdownChart />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-2">
        <div className={`col-span-1 lg:col-span-2 order-2 lg:order-1 ${role !== 'admin' ? 'lg:col-span-3' : ''}`}>
          <TransactionList />
        </div>
        <div className="col-span-1 order-1 lg:order-2 flex flex-col gap-6">
          <Insights />
          {role === 'admin' && <TransactionForm />}
        </div>
      </div>
    </DashboardLayout>
  );
}

function App() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}

export default App;
