import React from 'react';
import { Header } from '../components/common/Header';

export const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background transition-colors duration-200 flex flex-col">
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-6">
          {children}
        </div>
      </main>
    </div>
  );
};
