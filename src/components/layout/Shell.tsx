import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, FileText, Settings, User, 
  ChevronLeft, ChevronRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

import logo from '../../Logo/avancon_logo-1318.svg';

export function Shell({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-brand-50 overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isCollapsed ? 80 : 256 }}
        className="border-r border-brand-200 bg-white flex flex-col relative z-50 shadow-sm"
      >
        <div className={cn("p-6 flex items-center transition-all", isCollapsed ? "justify-center px-4" : "justify-between")}>
          {!isCollapsed && (
            <NavLink to="/quotations" className="flex items-center gap-2">
              <img 
                src={logo} 
                alt="Avancon Logo" 
                className="h-6 w-auto grayscale contrast-125"
              />
            </NavLink>
          )}
          {isCollapsed && (
            <div className="w-8 h-8 bg-brand-900 rounded-lg flex items-center justify-center text-white font-bold text-xs uppercase">
              A
            </div>
          )}
          
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="absolute -right-3 top-12 w-6 h-6 bg-white border border-brand-200 rounded-full flex items-center justify-center text-brand-400 hover:text-brand-900 shadow-sm z-50"
          >
            {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" isCollapsed={isCollapsed} />
          <NavItem to="/quotations" icon={<FileText size={20} />} label="Quotations" isCollapsed={isCollapsed} />
        </nav>

        <div className={cn("p-4 border-t border-brand-200 space-y-1", isCollapsed && "items-center")}>
          <NavItem to="/settings" icon={<Settings size={20} />} label="Settings" isCollapsed={isCollapsed} />
          <div className={cn("flex items-center gap-3 px-3 py-2 text-brand-500 rounded-lg", isCollapsed && "justify-center")}>
            <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center shrink-0">
              <User size={16} />
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-brand-900 truncate uppercase">Sales Agent</p>
                <p className="text-[10px] text-brand-500 truncate">agent@avancon.com</p>
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-16 border-b border-brand-200 bg-white flex items-center justify-between px-8 z-40">
          <PageBreadcrumbs />
          <div className="flex items-center gap-4">
             {/* Optional global actions */}
          </div>
        </header>

        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

function NavItem({ to, icon, label, isCollapsed }: { to: string; icon: React.ReactNode; label: string; isCollapsed: boolean }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => cn(
        "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-all",
        isActive 
          ? "bg-brand-900 text-white shadow-sm" 
          : "text-brand-500 hover:bg-brand-100 hover:text-brand-900",
        isCollapsed && "justify-center px-2"
      )}
    >
      <div className="shrink-0">{icon}</div>
      {!isCollapsed && <span className="truncate">{label}</span>}
    </NavLink>
  );
}

function PageBreadcrumbs() {
  const navigate = useNavigate();
  const location = useLocation();
  const paths = location.pathname.split('/').filter(Boolean);
  
  const getLabel = (segment: string) => {
    if (segment === 'builder') return 'New';
    if (segment === 'new') return 'New';
    return segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
  };

  return (
    <nav className="flex text-xs font-medium text-brand-400">
      <button 
        onClick={() => navigate('/quotations')}
        className="uppercase hover:text-brand-900 transition-colors cursor-pointer"
      >
        quotations
      </button>
      {paths.length > 1 && (
        <>
          <span className="mx-2">/</span>
          <span className="uppercase text-brand-900">
            {getLabel(paths[paths.length - 1])}
          </span>
        </>
      )}
    </nav>
  );
}
