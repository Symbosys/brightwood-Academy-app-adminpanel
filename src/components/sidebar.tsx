import React, { useState } from 'react';
import { 
  School,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  LogOut
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  path?: string;
  children?: { label: string; path: string; icon?: React.ElementType }[];
  isOpen: boolean;
  toggleOpen: () => void;
  isCollapsed: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ 
  icon: Icon, 
  label, 
  path, 
  children, 
  isOpen, 
  toggleOpen, 
  isCollapsed 
}) => {
  const hasChildren = children && children.length > 0;

  if (isCollapsed) {
    return (
      <div className="group relative flex items-center justify-center py-3 cursor-pointer">
        <div className="p-2 rounded-lg transition-colors group-hover:bg-blue-50/10 text-slate-400 group-hover:text-blue-400">
          <Icon size={22} />
        </div>
        <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
          {label}
        </div>
      </div>
    );
  }

  if (hasChildren) {
    return (
      <div className="mb-1">
        <button
          onClick={toggleOpen}
          className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl transition-all duration-200 group ${
            isOpen ? 'bg-blue-600/10 text-blue-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
          }`}
        >
          <div className="flex items-center gap-3">
            <Icon size={20} className={isOpen ? 'text-blue-400' : 'group-hover:text-slate-200'} />
            <span className="font-medium text-[15px]">{label}</span>
          </div>
          {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </button>
        
        {isOpen && (
          <div className="mt-1 ml-4 pl-4 border-l border-slate-800 flex flex-col gap-1">
            {children.map((child) => (
              <NavLink
                key={child.path}
                to={child.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                    isActive 
                      ? 'text-blue-400 bg-blue-400/5 font-medium' 
                      : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/30'
                  }`
                }
              >
                {child.icon && <child.icon size={16} />}
                {child.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <NavLink
      to={path || '#'}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 group mb-1 ${
          isActive 
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
            : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
        }`
      }
    >
      <Icon size={20} className="transition-transform duration-200 group-hover:scale-110" />
      <span className="font-medium text-[15px]">{label}</span>
    </NavLink>
  );
};

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, setIsCollapsed }) => {
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  const toggleMenu = (menu: string) => {
    setOpenMenus(prev => ({
      ...prev,
      [menu]: !prev[menu]
    }));
  };

  const handleLogout = () => {
    const isConfirmed = window.confirm("Are you sure you want to end your administrative session?");
    if (isConfirmed) {
      // Mock logout logic
      window.location.href = "/"; // Redirect to root (or login if implemented)
    }
  };

  const menuGroups = [
    {
      label: 'Institutional Console',
      items: [
        { icon: School, label: 'School Registry', path: '/' },
      ]
    }
  ];

  return (
    <aside 
      className={`fixed left-0 top-0 h-screen bg-[#0f172a] border-r border-slate-800 transition-all duration-300 ease-in-out z-40 flex flex-col ${
        isCollapsed ? 'w-20' : 'w-72'
      }`}
    >
      {/* Sidebar Header */}
      <div className="h-20 flex items-center justify-between px-6 border-b border-slate-800/50">
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
              <School className="text-white" size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent leading-none">
                Brightwood
              </span>
              <span className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] mt-1 ml-0.5">
                School
              </span>
            </div>
          </div>
        )}
        {isCollapsed && (
          <div className="w-full flex justify-center">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
              <School className="text-white" size={20} />
            </div>
          </div>
        )}
      </div>

      {/* Toggle Button for Mobile/Desktop */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-24 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white border-2 border-[#0f172a] hover:bg-blue-500 transition-colors z-50 shadow-md"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Sidebar Content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sidebar-scrollbar scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
        {menuGroups.map((group, idx) => (
          <div key={idx} className="mb-6">
            {!isCollapsed && group.label && (
              <h3 className="px-4 text-[11px] uppercase tracking-wider text-slate-500 font-bold mb-3">
                {group.label}
              </h3>
            )}
            <div className="space-y-1">
              {group.items.map((item, itemIdx) => (
                <SidebarItem
                  key={itemIdx}
                  icon={item.icon}
                  label={item.label}
                  path={item.path}
                  isOpen={openMenus[item.label] || false}
                  toggleOpen={() => toggleMenu(item.label)}
                  isCollapsed={isCollapsed}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-slate-800/50">
        {!isCollapsed ? (
          <div className="space-y-3">
             <div className="p-3 rounded-2xl bg-slate-800/30 border border-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-inner shrink-0">
                    AD
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="text-sm font-semibold text-slate-200 truncate">Administrator</p>
                    <p className="text-[11px] text-slate-500 truncate">Super Admin Access</p>
                  </div>
                </div>
             </div>
             
             <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all font-bold text-sm group"
             >
                <LogOut size={18} className="group-hover:rotate-12 transition-transform" />
                <span>Logout Session</span>
             </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
             <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-inner">
                AD
             </div>
             <button 
                onClick={handleLogout}
                className="p-3 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all group relative"
             >
                <LogOut size={20} />
                <div className="absolute left-full ml-4 px-2 py-1 bg-rose-500 text-white text-[10px] font-black rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 uppercase tracking-widest">
                   Exit System
                </div>
             </button>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
