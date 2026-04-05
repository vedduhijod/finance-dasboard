import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Folder, CheckCircle, Lightbulb, ChevronRight, User } from 'lucide-react';

export default function Assignment() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans pb-32">
      {/* Top Navbar */}
      <header className="border-b border-gray-100 bg-white sticky top-0 z-10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary-600 text-white p-1 rounded-md">
            {/* Logo placeholder */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
            </svg>
          </div>
          <span className="font-semibold text-lg tracking-tight">AssignMent AI</span>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-50 rounded-md transition-colors">
            <User size={16} />
            Test Child
          </button>
          <button className="text-gray-400 hover:text-gray-600 transition-colors">
            <Bell size={20} />
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary-500 to-purple-500 flex items-center justify-center text-white text-sm font-medium">
            TC
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-8 flex gap-8 items-start">
        {/* Left Column: Assignment Details */}
        <div className="flex-1 w-full lg:w-2/3">
          
          <div className="border border-gray-200 rounded-xl p-6 bg-white shadow-sm mb-6 flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-primary-50 text-primary-600 p-3 rounded-lg border border-primary-100">
                <Folder size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Finance Dashboard UI</h1>
                <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
                  <span>Assignment description</span>
                  <span className="bg-primary-50 text-primary-700 text-xs px-2 py-0.5 rounded-full font-medium ml-2 border border-primary-100">Active</span>
                </p>
              </div>
            </div>
            <button className="flex items-center gap-2 text-primary-600 bg-white border border-gray-200 shadow-sm px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
              <CheckCircle size={16} />
              Mark Done
            </button>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="border-b border-gray-100 px-6 py-4">
               <h2 className="font-semibold text-gray-900 border-b-2 border-primary-600 inline-block pb-4 -mb-[17px]">Assignment Details</h2>
            </div>
            
            <div className="p-8 prose prose-slate max-w-none text-gray-800 text-[15px] leading-relaxed">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Finance Dashboard UI</h2>
              
              <h3 className="text-xl font-semibold mt-8 mb-3 text-gray-900">Objective</h3>
              <p className="mb-4">
                Build a modern, responsive single-page finance dashboard using a matching tech stack as seen above (React or Next.js, Tailwind CSS).
              </p>
              
              <div className="bg-gray-50 border-l-4 border-gray-300 p-4 mb-6 rounded-r-md text-gray-700 text-sm italic">
                Note: Do not worry if you don't perfect this down to the pixel - this is just a simulation. Focus on writing clean code, a good user experience, and following all instructions carefully.
              </div>

              <h3 className="text-xl font-semibold mt-8 mb-3 text-gray-900">Key Instructions</h3>
              <ul className="list-disc pl-5 space-y-2 mb-6 marker:text-gray-400">
                <li>Use React hooks/context for state management (or just basic component state if you prefer for simplicity).</li>
                <li>Replicate as much as modern SaaS platforms (like Stripe, Plaid, Square, etc.) as your design inspiration.</li>
                <li>Create your own mock data, keep it simple (e.g. 10-15 transaction items, some fake categories).</li>
              </ul>

              <h3 className="text-xl font-semibold mt-8 mb-3 text-gray-900">Flexibility</h3>
              <p className="mb-4">This test requires you to:</p>
              <ul className="list-disc pl-5 space-y-2 mb-6 marker:text-gray-400">
                <li>Pick simple but modern UI conventions. When things are not explicitly mentioned, assume good modern UI/UX practices (e.g. padding, typography, colors).</li>
                <li>Write accessible, semantic HTML code.</li>
                <li>Ensure the app is responsive on mobile.</li>
              </ul>

              <h3 className="text-xl font-semibold mt-8 mb-3 text-gray-900">Scenario</h3>
              <p className="mb-4">You're a junior front-end developer tasked with building the very first version of a finance dashboard.</p>
              <p className="mb-4 font-medium text-gray-900">Core features you must include:</p>
              <ul className="list-disc pl-5 space-y-2 mb-6 marker:text-gray-400">
                <li>Core dashboard overview cards.</li>
                <li>Transactions list.</li>
                <li>Role-based UI functionality.</li>
              </ul>

              <h3 className="text-xl font-semibold mt-8 mb-4 border-b border-gray-200 pb-2 text-gray-900">Core Requirements</h3>
              
              <h4 className="font-semibold text-lg mt-6 mb-2 text-gray-900">1 Dashboard Overview</h4>
              <p className="mb-2 text-sm text-gray-600">Summary cards (Total Balance, Income, Expenses).</p>
              <ul className="list-disc pl-5 space-y-2 mb-6 text-sm marker:text-gray-400">
                <li>A visual chart/graph (e.g. Line chart for trend, or Bar chart)</li>
                <li>A breakdown of spending (visual or text-based)</li>
              </ul>

              <h4 className="font-semibold text-lg mt-6 mb-2 text-gray-900">2 Transactions Section</h4>
              <p className="mb-2 text-sm text-gray-600">Table format list of recent transactions.</p>
              <ul className="list-disc pl-5 space-y-2 mb-6 text-sm marker:text-gray-400">
                <li>Columns: Date, Amount, Category, Type, Status.</li>
                <li>Search/Filter by Date, Type, Category.</li>
                <li>Sorting by columns.</li>
              </ul>

              <h4 className="font-semibold text-lg mt-6 mb-2 text-gray-900">3 Role-Based UI</h4>
              <p className="mb-2 text-sm text-gray-600">Role toggle switch (Viewer / Admin).</p>
              <ul className="list-disc pl-5 space-y-2 mb-6 text-sm marker:text-gray-400">
                <li><strong>Viewer mode:</strong> read-only functionality.</li>
                <li><strong>Admin mode:</strong> add, edit, or delete transactions.</li>
              </ul>

              <h4 className="font-semibold text-lg mt-6 mb-2 text-gray-900">4 Insights Section</h4>
              <p className="mb-2 text-sm text-gray-600">Visual or text-based summary of:</p>
              <ul className="list-disc pl-5 space-y-2 mb-6 text-sm marker:text-gray-400">
                <li>Highest spending category.</li>
                <li>Monthly comparison.</li>
                <li>Some mock analytics insights/hints.</li>
              </ul>

              <h4 className="font-semibold text-lg mt-6 mb-2 text-gray-900">5 State Management</h4>
              <p className="mb-2 text-sm text-gray-600">Manage the application state (transactions, current role).</p>
              <ul className="list-disc pl-5 space-y-2 mb-6 text-sm marker:text-gray-400">
                <li>e.g. React Context, Zustand, Redux</li>
              </ul>

              <h4 className="font-semibold text-lg mt-6 mb-2 text-gray-900">6 UI and UX Requirements</h4>
              <ul className="list-disc pl-5 space-y-2 mb-8 text-sm marker:text-gray-400">
                <li>Responsive Mobile Support.</li>
                <li>Empty state handling for charts & table.</li>
                <li>Sleek, clean typography (e.g. Inter, Roboto).</li>
              </ul>
              
              <h3 className="text-xl font-semibold mt-8 mb-4 border-b border-gray-200 pb-2 text-gray-900">Optional Enhancements</h3>
              <ul className="list-disc pl-5 space-y-2 mb-8 marker:text-gray-400">
                <li>Dark Mode toggle.</li>
                <li>LocalStorage persistence.</li>
                <li>Export to PDF or CSV.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-1/3 space-y-6">
          
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2 mb-4">
              <CheckCircle size={16} className="text-gray-400" />
              Submission Details
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1 uppercase tracking-wider">Due Date</p>
                <div className="flex items-center gap-2 text-gray-900 bg-gray-50 border border-gray-100 px-3 py-2 rounded-lg font-medium">
                  Mon, 08 Apr, 2026
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1 uppercase tracking-wider">Status</p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  <span className="text-sm text-gray-700 font-medium">In Progress</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Expected Outcomes</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0"></span>
                <span>A well-structured project using Vite or Next.js layout features.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0"></span>
                <span>High visual quality replicating premium SaaS dashboard standards.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0"></span>
                <span>Fully functional role toggle demonstrating conditional rendering.</span>
              </li>
            </ul>
          </div>

          <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-amber-800 flex items-center gap-2 mb-3">
              <Lightbulb size={16} className="text-amber-600" />
              Tips for Success
            </h3>
            <p className="text-sm text-amber-700 leading-relaxed">
              Don't rush building the charts! Ensure you've styled your core table and cards perfectly first. A great table experience is worth more than a broken chart.
            </p>
          </div>

          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full bg-[#2A3047] hover:bg-[#1E2335] text-white font-medium py-3.5 px-4 rounded-xl flex justify-center shadow-lg shadow-[#2A3047]/20 transition-all duration-200"
          >
            Submit Assignment
          </button>
        </div>
      </main>

      {/* Floating Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-900">Ready to submit this assignment?</p>
            <p className="text-xs text-gray-500 mt-0.5">Make sure to view the Finance Dashboard demo below.</p>
          </div>
          <button 
            onClick={() => navigate('/dashboard')}
            className="bg-[#2A3047] hover:bg-[#1E2335] text-white font-medium py-2.5 px-6 rounded-lg shadow-md transition-all duration-200"
          >
            Submit Assignment
          </button>
        </div>
      </div>
    </div>
  );
}
