import React from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { Sun, Moon, LayoutDashboard, Settings, LogOut, Wallet } from 'lucide-react';

export const Header = () => {
  const { role, setRole, theme, toggleTheme } = useDashboard();

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border bg-card/80 px-6 backdrop-blur-md">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
          <Wallet size={20} />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-textMain hidden sm:block">FinDash</h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Role Switcher */}
        <div className="flex items-center gap-2 rounded-lg bg-background p-1 border border-border">
          <button
            onClick={() => setRole('viewer')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-all ${
              role === 'viewer' ? 'bg-card shadow text-textMain' : 'text-textMuted hover:text-textMain'
            }`}
          >
            Viewer
          </button>
          <button
            onClick={() => setRole('admin')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-all ${
              role === 'admin' ? 'bg-card shadow text-textMain' : 'text-textMuted hover:text-textMain'
            }`}
          >
            Admin
          </button>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="rounded-full p-2 text-textMuted hover:bg-background hover:text-textMain transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* User Profile Mockup */}
        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="hidden flex-col items-end sm:flex text-sm">
            <span className="font-semibold text-textMain">Jane Doe</span>
            <span className="text-xs text-textMuted capitalize">{role}</span>
          </div>
          <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-primary to-teal-400 border-2 border-background" />
        </div>
      </div>
    </header>
  );
};
