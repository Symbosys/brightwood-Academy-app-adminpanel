import React, { useState } from 'react';
import Sidebar from './sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#020617] text-slate-200 font-sans antialiased overflow-x-hidden">
      {/* Sidebar - Shared state for smooth transitions */}
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      
      {/* Main Content Area - Margins match sidebar width exactly */}
      <main className={`flex-1 transition-all duration-300 ease-in-out min-h-screen ${
        isCollapsed ? 'ml-20' : 'ml-72'
      }`}>
        {/* Top Navigation Bar */}
        <header className="h-20 border-b border-slate-800/50 bg-[#0f172a]/60 backdrop-blur-xl sticky top-0 z-30 flex items-center justify-between px-8">
          <div>
            <h2 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] mb-0.5">System Status: Active</h2>
            <h1 className="text-xl font-black text-white tracking-tight">Management Console</h1>
          </div>
          
          <div className="flex items-center gap-6">
             <div className="hidden md:flex flex-col items-end">
                <span className="text-xs font-bold text-slate-300">Academic Year</span>
                <span className="text-[10px] text-slate-500 font-medium">2024 - 2025 (Current)</span>
             </div>
             <div className="h-10 w-10 rounded-2xl bg-slate-800/50 flex items-center justify-center border border-slate-700/50 cursor-pointer hover:bg-blue-600/20 hover:border-blue-500/50 transition-all group">
                <div className="w-2 h-2 rounded-full bg-blue-500 group-hover:animate-pulse"></div>
             </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="p-4 md:p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
