import React, { useState, useMemo } from 'react';
import { 
  ArrowUpRight, ArrowDownRight, DollarSign, Wallet, 
  Search, Filter, Plus, ArrowLeft, MoreHorizontal,
  PieChart, TrendingUp, ShieldCheck, Eye, Trash2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { format } from 'date-fns';
import { cn } from '../lib/utils';

// --- Mock Data ---
const initialTransactions = [
  { id: 1, date: '2026-04-01', amount: 3500.00, category: 'Salary', type: 'Income', status: 'Completed' },
  { id: 2, date: '2026-04-02', amount: 150.00, category: 'Groceries', type: 'Expense', status: 'Completed' },
  { id: 3, date: '2026-04-03', amount: 80.00, category: 'Utilities', type: 'Expense', status: 'Pending' },
  { id: 4, date: '2026-04-05', amount: 200.00, category: 'Freelance', type: 'Income', status: 'Completed' },
  { id: 5, date: '2026-04-07', amount: 1200.00, category: 'Rent', type: 'Expense', status: 'Completed' },
  { id: 6, date: '2026-04-08', amount: 45.00, category: 'Dining', type: 'Expense', status: 'Completed' },
  { id: 7, date: '2026-04-10', amount: 90.00, category: 'Transport', type: 'Expense', status: 'Completed' },
  { id: 8, date: '2026-04-12', amount: 500.00, category: 'Investments', type: 'Expense', status: 'Pending' },
  { id: 9, date: '2026-04-15', amount: 2500.00, category: 'Bonus', type: 'Income', status: 'Completed' },
  { id: 10, date: '2026-04-18', amount: 60.00, category: 'Groceries', type: 'Expense', status: 'Completed' },
  { id: 11, date: '2026-04-20', amount: 120.00, category: 'Entertainment', type: 'Expense', status: 'Completed' },
  { id: 12, date: '2026-04-22', amount: 35.00, category: 'Utilities', type: 'Expense', status: 'Completed' },
  { id: 13, date: '2026-04-25', amount: 300.00, category: 'Consulting', type: 'Income', status: 'Pending' },
  { id: 14, date: '2026-04-28', amount: 210.00, category: 'Dining', type: 'Expense', status: 'Completed' },
  { id: 15, date: '2026-04-30', amount: 15.00, category: 'Subscriptions', type: 'Expense', status: 'Completed' },
];

const trendData = [
  { name: 'Apr 1', value: 3500 },
  { name: 'Apr 5', value: 3700 },
  { name: 'Apr 10', value: 2500 },
  { name: 'Apr 15', value: 5000 },
  { name: 'Apr 20', value: 4880 },
  { name: 'Apr 25', value: 5180 },
  { name: 'Apr 30', value: 4955 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function Dashboard() {
  const navigate = useNavigate();
  const [role, setRole] = useState('Viewer'); // 'Viewer' or 'Admin'
  const [transactions, setTransactions] = useState(initialTransactions);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');

  // Derived state calculations
  const { totalIn, totalOut, balance } = useMemo(() => {
    let _in = 0, _out = 0;
    transactions.forEach(t => {
      if (t.type === 'Income') _in += t.amount;
      if (t.type === 'Expense') _out += t.amount;
    });
    return { totalIn: _in, totalOut: _out, balance: _in - _out };
  }, [transactions]);

  const expensesByCategory = useMemo(() => {
    const map = {};
    transactions.forEach(t => {
      if (t.type === 'Expense') {
        map[t.category] = (map[t.category] || 0) + t.amount;
      }
    });
    return Object.entries(map).map(([name, value]) => ({ name, value })).sort((a,b) => b.value - a.value);
  }, [transactions]);

  const highestSpendingCat = expensesByCategory.length > 0 ? expensesByCategory[0] : null;

  // Filters for table
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchSearch = t.category.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.amount.toString().includes(searchTerm);
      const matchType = filterType === 'All' ? true : t.type === filterType;
      return matchSearch && matchType;
    }).sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [transactions, searchTerm, filterType]);

  const handleDelete = (id) => {
    if (role !== 'Admin') return;
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const addRandomTransaction = () => {
    if (role !== 'Admin') return;
    const newTx = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      amount: Math.floor(Math.random() * 500) + 10,
      category: 'Random',
      type: Math.random() > 0.5 ? 'Income' : 'Expense',
      status: 'Completed',
    };
    setTransactions([newTx, ...transactions]);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Top Nav */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/')} 
            className="p-2 hover:bg-gray-100 rounded-full transition-colors group"
          >
            <ArrowLeft size={20} className="text-gray-500 group-hover:text-gray-900" />
          </button>
          <div>
            <h1 className="font-bold text-xl tracking-tight text-gray-900">Finance Dashboard</h1>
            <p className="text-xs text-gray-500 mt-0.5 font-medium">Test Organization</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          {/* Role Toggle */}
          <div className="flex bg-gray-100 p-1 rounded-lg border border-gray-200 shadow-inner">
            <button
              onClick={() => setRole('Viewer')}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-200",
                role === 'Viewer' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
              )}
            >
              <Eye size={14} /> Viewer
            </button>
            <button
              onClick={() => setRole('Admin')}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-200",
                role === 'Admin' ? "bg-white text-primary-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
              )}
            >
              <ShieldCheck size={14} /> Admin
            </button>
          </div>

          <div className="h-8 w-px bg-gray-200"></div>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold">Jane Doe</p>
              <p className="text-xs text-gray-500">{role}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary-100 border border-primary-200 flex items-center justify-center text-primary-700 font-bold shadow-sm">
              JD
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Overview Widgets */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Balance Card */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
               <Wallet size={80} className="text-blue-600 -mr-6 -mt-6 transform rotate-12" />
            </div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-500 font-medium text-sm">Total Balance</h3>
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><Wallet size={18} /></div>
            </div>
            <p className="text-3xl font-bold text-gray-900 tracking-tight">
              ${balance.toLocaleString(undefined, {minimumFractionDigits: 2})}
            </p>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1 font-medium">
                <TrendingUp size={14} /> +2.4%
              </span>
              <span className="text-gray-400 ml-2">vs last month</span>
            </div>
          </div>

          {/* Income Card */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-500 font-medium text-sm">Total Income</h3>
              <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600"><ArrowDownRight size={18} /></div>
            </div>
            <p className="text-3xl font-bold text-gray-900 tracking-tight">
              ${totalIn.toLocaleString(undefined, {minimumFractionDigits: 2})}
            </p>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1 font-medium">
                <TrendingUp size={14} /> +12.5%
              </span>
              <span className="text-gray-400 ml-2">vs last month</span>
            </div>
          </div>

          {/* Expenses Card */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-500 font-medium text-sm">Total Expenses</h3>
              <div className="bg-rose-50 p-2 rounded-lg text-rose-600"><ArrowUpRight size={18} /></div>
            </div>
            <p className="text-3xl font-bold text-gray-900 tracking-tight">
              ${totalOut.toLocaleString(undefined, {minimumFractionDigits: 2})}
            </p>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full flex items-center gap-1 font-medium">
                <ArrowUpRight size={14} /> +4.1%
              </span>
              <span className="text-gray-400 ml-2">vs last month</span>
            </div>
          </div>
        </section>

        {/* Charts and Insights Section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Main Chart */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm lg:col-span-2">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Balance Trend</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} tickFormatter={(v) => `$${v}`} dx={-10} />
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value) => [`$${value}`, 'Balance']}
                  />
                  <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Insights / Categorical Spend */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <PieChart size={20} className="text-blue-500" />
              Insights
            </h3>
            
            <div className="flex-1">
              <div className="mb-6 bg-rose-50 border border-rose-100 p-4 rounded-xl">
                <p className="text-xs text-rose-600 font-semibold uppercase tracking-wider mb-1">Top Spend Area</p>
                {highestSpendingCat ? (
                  <div>
                    <div className="flex justify-between items-end">
                      <span className="text-xl font-bold text-rose-900">{highestSpendingCat.name}</span>
                      <span className="text-lg font-semibold text-rose-700">${highestSpendingCat.value}</span>
                    </div>
                    <div className="w-full bg-rose-200 rounded-full h-1.5 mt-3">
                      <div className="bg-rose-500 h-1.5 rounded-full" style={{ width: `${(highestSpendingCat.value / totalOut) * 100}%` }}></div>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">No data available.</p>
                )}
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-700 mb-4">Expenses Breakdown</p>
                <div className="space-y-3">
                  {expensesByCategory.slice(0, 4).map((cat, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2">
                         <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                         <span className="text-gray-600">{cat.name}</span>
                      </div>
                      <span className="font-semibold text-gray-900">${cat.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Transactions Table */}
        <section className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 max-sm:flex-col sm:flex sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Recent Transactions</h3>
              <p className="text-sm text-gray-500 mt-1">View and manage your recent financial activity.</p>
            </div>
            
            <div className="flex items-center gap-3 mt-4 sm:mt-0">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 w-full sm:w-64 transition-all"
                />
              </div>
              
              <select 
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 focus:outline-none cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <option value="All">All Types</option>
                <option value="Income">Income</option>
                <option value="Expense">Expense</option>
              </select>

              {role === 'Admin' && (
                <button 
                  onClick={addRandomTransaction}
                  className="bg-primary-600 hover:bg-primary-700 text-white p-2 rounded-lg shadow-sm transition-colors flex items-center justify-center flex-shrink-0"
                  aria-label="Add transaction"
                >
                  <Plus size={20} />
                </button>
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-gray-50/50 text-gray-500 text-xs uppercase tracking-wider font-semibold border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4">Transaction</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Status</th>
                  {role === 'Admin' && <th className="px-6 py-4 text-right">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={role === 'Admin' ? 6 : 5} className="px-6 py-12 text-center text-gray-500">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <Search size={32} className="text-gray-300 mb-2" />
                        <p className="font-medium text-gray-900">No transactions found</p>
                        <p className="text-sm">Try adjusting your search or filters.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredTransactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center",
                            tx.type === 'Income' ? "bg-emerald-50 text-emerald-600" : "bg-gray-100 text-gray-600"
                          )}>
                            {tx.type === 'Income' ? <ArrowDownRight size={18} /> : <ArrowUpRight size={18} />}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{tx.category}</p>
                            <p className="text-xs text-gray-500">Transfer via Web</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "font-bold",
                          tx.type === 'Income' ? "text-emerald-600" : "text-gray-900"
                        )}>
                          {tx.type === 'Income' ? '+' : '-'}${tx.amount.toLocaleString(undefined, {minimumFractionDigits: 2})}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {tx.type === 'Income' ? (
                          <span className="bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-md text-xs font-semibold border border-emerald-100">Income</span>
                        ) : (
                          <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md text-xs font-semibold border border-gray-200">Expense</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-gray-500 text-sm">
                        {format(new Date(tx.date), 'MMM dd, yyyy')}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "w-2 h-2 rounded-full",
                            tx.status === 'Completed' ? "bg-emerald-500" : "bg-amber-400"
                          )}></span>
                          <span className="text-sm font-medium">{tx.status}</span>
                        </div>
                      </td>
                      {role === 'Admin' && (
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={() => handleDelete(tx.id)}
                            className="text-gray-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                            title="Delete Transaction"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
