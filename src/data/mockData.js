import { subDays, subMonths } from 'date-fns';

const now = new Date();

export const initialTransactions = [
  { id: '1', date: subDays(now, 1).toISOString(), amount: 150.0, category: 'Groceries', type: 'expense', description: 'Whole Foods Market' },
  { id: '2', date: subDays(now, 2).toISOString(), amount: 3200.0, category: 'Salary', type: 'income', description: 'Tech Corp Inc.' },
  { id: '3', date: subDays(now, 3).toISOString(), amount: 45.5, category: 'Entertainment', type: 'expense', description: 'Netflix Subscription' },
  { id: '4', date: subDays(now, 5).toISOString(), amount: 120.0, category: 'Utilities', type: 'expense', description: 'Electric Bill' },
  { id: '5', date: subDays(now, 8).toISOString(), amount: 85.0, category: 'Dining', type: 'expense', description: 'Local Restaurant' },
  { id: '6', date: subDays(now, 10).toISOString(), amount: 1500.0, category: 'Rent', type: 'expense', description: 'Monthly Rent' },
  { id: '7', date: subDays(now, 12).toISOString(), amount: 200.0, category: 'Shopping', type: 'expense', description: 'Amazon Purchases' },
  { id: '8', date: subDays(now, 15).toISOString(), amount: 50.0, category: 'Transport', type: 'expense', description: 'Uber Rides' },
  { id: '9', date: subDays(now, 20).toISOString(), amount: 300.0, category: 'Freelance', type: 'income', description: 'Web Design Project' },
  { id: '10', date: subDays(now, 25).toISOString(), amount: 110.0, category: 'Groceries', type: 'expense', description: "Trader Joe's" },
  { id: '11', date: subMonths(now, 1).toISOString(), amount: 3200.0, category: 'Salary', type: 'income', description: 'Tech Corp Inc.' },
  { id: '12', date: subDays(subMonths(now, 1), 2).toISOString(), amount: 1500.0, category: 'Rent', type: 'expense', description: 'Monthly Rent' },
  { id: '13', date: subDays(subMonths(now, 1), 5).toISOString(), amount: 210.0, category: 'Groceries', type: 'expense', description: 'Whole Foods Market' },
  { id: '14', date: subDays(subMonths(now, 1), 10).toISOString(), amount: 130.0, category: 'Utilities', type: 'expense', description: 'Water & Gas' },
  { id: '15', date: subDays(subMonths(now, 1), 15).toISOString(), amount: 60.0, category: 'Entertainment', type: 'expense', description: 'Movie Tickets' },
];

export const CATEGORIES = [
  'Groceries',
  'Salary',
  'Entertainment',
  'Utilities',
  'Dining',
  'Rent',
  'Shopping',
  'Transport',
  'Freelance',
  'Other'
];
