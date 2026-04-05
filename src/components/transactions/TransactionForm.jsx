import React, { useState } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { CATEGORIES } from '../../data/mockData';
import { Card } from '../ui/Card';
import { Plus } from 'lucide-react';

export const TransactionForm = () => {
  const { addTransaction } = useDashboard();
  const [isOpen, setIsOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: CATEGORIES[0],
    type: 'expense',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount) return;

    addTransaction({
      description: formData.description,
      amount: parseFloat(formData.amount),
      category: formData.category,
      type: formData.type,
      date: new Date(formData.date).toISOString(),
    });

    // Reset and close
    setFormData({
      description: '',
      amount: '',
      category: CATEGORIES[0],
      type: 'expense',
      date: new Date().toISOString().split('T')[0]
    });
    setIsOpen(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white p-3 rounded-xl font-medium transition-colors shadow-sm"
      >
        <Plus size={20} />
        Add New Transaction
      </button>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-textMain">New Transaction</h3>
        <button onClick={() => setIsOpen(false)} className="text-textMuted hover:text-textMain text-sm">Cancel</button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 text-sm font-medium text-textMain">Type</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, type: 'expense' })}
              className={`p-2 rounded-lg text-sm font-medium transition-colors border ${
                formData.type === 'expense' 
                  ? 'bg-danger/10 text-danger border-danger/30' 
                  : 'bg-background text-textMuted border-border hover:bg-border/50'
              }`}
            >
              Expense
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, type: 'income' })}
              className={`p-2 rounded-lg text-sm font-medium transition-colors border ${
                formData.type === 'income' 
                  ? 'bg-success/10 text-success border-success/30' 
                  : 'bg-background text-textMuted border-border hover:bg-border/50'
              }`}
            >
              Income
            </button>
          </div>
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium text-textMain">Amount</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-textMuted">
              $
            </div>
            <input
              type="number"
              name="amount"
              step="0.01"
              required
              min="0"
              value={formData.amount}
              onChange={handleChange}
              className="bg-background border border-border text-textMain text-sm rounded-lg focus:ring-primary focus:border-primary block w-full pl-8 p-2.5 outline-none"
              placeholder="0.00"
            />
          </div>
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium text-textMain">Description</label>
          <input
            type="text"
            name="description"
            required
            value={formData.description}
            onChange={handleChange}
            className="bg-background border border-border text-textMain text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 outline-none"
            placeholder="e.g. Netflix Subscription"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 text-sm font-medium text-textMain">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="bg-background border border-border text-textMain text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 outline-none"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium text-textMain">Date</label>
            <input
              type="date"
              name="date"
              required
              value={formData.date}
              onChange={handleChange}
              className="bg-background border border-border text-textMain text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full text-white bg-primary hover:bg-primary-hover font-medium rounded-lg text-sm px-5 py-2.5 text-center mt-2 transition-colors shadow"
        >
          Save Transaction
        </button>
      </form>
    </Card>
  );
};
