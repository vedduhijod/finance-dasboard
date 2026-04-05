import React, { useState, useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { Card } from '../ui/Card';
import { Search, ArrowUpDown, Trash2, Edit, Download } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export const TransactionList = () => {
  const { transactions, role, deleteTransaction } = useDashboard();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [filterType, setFilterType] = useState('all');

  const filteredAndSorted = useMemo(() => {
    let result = [...transactions];

    if (filterType !== 'all') {
      result = result.filter(t => t.type === filterType);
    }

    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter(t => 
        t.description.toLowerCase().includes(lower) || 
        t.category.toLowerCase().includes(lower)
      );
    }

    result.sort((a, b) => {
      if (sortConfig.key === 'date') {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return sortConfig.direction === 'asc' ? dateA - dateB : dateB - dateA;
      }
      if (sortConfig.key === 'amount') {
        return sortConfig.direction === 'asc' ? a.amount - b.amount : b.amount - a.amount;
      }
      return 0;
    });

    return result;
  }, [transactions, searchTerm, sortConfig, filterType]);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc'
    }));
  };

  const handleExportCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = filteredAndSorted.map(t => [
      format(parseISO(t.date), 'yyyy-MM-dd'),
      `"${t.description.replace(/"/g, '""')}"`,
      t.category,
      t.type,
      t.amount
    ]);
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "finance_transactions.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold text-textMain">Recent Transactions</h2>
            <button 
              onClick={handleExportCSV}
              className="flex items-center gap-1 text-xs font-medium text-textMuted hover:text-primary transition-colors bg-background px-2 py-1 rounded border border-border"
              title="Export as CSV"
            >
              <Download size={14} /> Export
            </button>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-background border border-border text-textMain text-sm rounded-lg focus:ring-primary focus:border-primary block p-2 outline-none"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search size={16} className="text-textMuted" />
              </div>
              <input
                type="text"
                className="bg-background border border-border text-textMain text-sm rounded-lg focus:ring-primary focus:border-primary block w-full pl-10 p-2 outline-none"
                placeholder="Search description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-sm text-left text-textMain">
          <thead className="text-xs text-textMuted uppercase bg-background border-b border-border sticky top-0">
            <tr>
              <th scope="col" className="px-6 py-3 cursor-pointer hover:bg-border/50 transition-colors" onClick={() => handleSort('date')}>
                <div className="flex items-center gap-1">
                  Date
                  <ArrowUpDown size={14} className={sortConfig.key === 'date' ? 'text-primary' : 'opacity-50'} />
                </div>
              </th>
              <th scope="col" className="px-6 py-3">Description</th>
              <th scope="col" className="px-6 py-3">Category</th>
              <th scope="col" className="px-6 py-3 cursor-pointer hover:bg-border/50 transition-colors" onClick={() => handleSort('amount')}>
                <div className="flex items-center gap-1">
                  Amount
                  <ArrowUpDown size={14} className={sortConfig.key === 'amount' ? 'text-primary' : 'opacity-50'} />
                </div>
              </th>
              {role === 'admin' && <th scope="col" className="px-6 py-3 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredAndSorted.length > 0 ? (
              filteredAndSorted.map((t) => (
                <tr key={t.id} className="bg-card border-b border-border hover:bg-background/50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    {format(parseISO(t.date), 'MMM dd, yyyy')}
                  </td>
                  <td className="px-6 py-4 font-medium text-textMain">
                    {t.description}
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-primary/10 text-primary text-xs font-medium px-2.5 py-0.5 rounded border border-primary/20">
                      {t.category}
                    </span>
                  </td>
                  <td className={`px-6 py-4 font-semibold ${t.type === 'income' ? 'text-success' : ''}`}>
                    {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                  </td>
                  {role === 'admin' && (
                    <td className="px-6 py-4 text-right">
                      {/* Editing is complex for this scope, let's just stick to delete for basic admin powers or leaving Edit icon disabled/mocking it */}
                      <button 
                        onClick={() => deleteTransaction(t.id)}
                        className="text-danger opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-danger/10 rounded"
                        title="Delete transaction"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={role === 'admin' ? 5 : 4} className="px-6 py-8 text-center text-textMuted">
                  No transactions found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
