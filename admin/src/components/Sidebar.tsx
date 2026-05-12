import { useState } from 'react';
import { Layers, Settings, LogOut, ChevronLeft, ChevronRight, Users, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import logo from '../assets/avancon_logo.svg';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export default function Sidebar({ activeTab, setActiveTab, isCollapsed, setIsCollapsed }: SidebarProps) {

  const menuItems = [
    { id: 'assets', label: 'Asset Master', icon: Layers },
    { id: 'quotations', label: 'All Quotations', icon: FileText },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'settings', label: 'Global Settings', icon: Settings },
  ];

  return (
    <motion.div 
      initial={false}
      animate={{ width: isCollapsed ? 80 : 256 }}
      className="h-screen bg-white border-r border-brand-200 flex flex-col sticky top-0 transition-all duration-300 relative group"
    >
      {/* Collapse Toggle Button */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-white border border-brand-200 rounded-full flex items-center justify-center text-brand-400 hover:text-brand-900 shadow-sm z-50 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      <div className="p-6">
        <div className="flex items-center gap-3 overflow-hidden h-10 group/logo">
          <img 
            src={logo} 
            alt="Avancon Logo" 
            className={`grayscale opacity-80 group-hover/logo:opacity-100 group-hover/logo:scale-105 transition-all duration-500 ${isCollapsed ? 'w-10 h-auto' : 'h-8 w-auto object-contain'}`}
            referrerPolicy="no-referrer"
          />
        </div>
        {!isCollapsed && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] text-brand-400 font-mono mt-3 whitespace-nowrap px-1 opacity-50">V2.4.0 ADMIN</motion.p>}
      </div>

      <nav className="flex-1 px-3 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            title={isCollapsed ? item.label : undefined}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group active:scale-[0.98] relative ${
              activeTab === item.id
                ? 'bg-brand-900 text-white'
                : 'text-brand-600 hover:bg-brand-50'
            }`}
          >
            <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'text-brand-400 group-hover:text-brand-600'} />
            {!isCollapsed && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-semibold text-sm whitespace-nowrap">{item.label}</motion.span>}
            
            {activeTab === item.id && (
              <motion.div
                layoutId="activeTabIndicator"
                className="ml-auto w-1 h-1 bg-white rounded-full"
              />
            )}
          </button>
        ))}
      </nav>

      <div className="p-3 mt-auto">
        <div className={`bg-brand-50 rounded-2xl border border-brand-200 transition-all ${isCollapsed ? 'p-2' : 'p-4'}`}>
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 shrink-0 rounded-full bg-brand-200 flex items-center justify-center text-brand-600 font-bold text-xs">
              AM
            </div>
            {!isCollapsed && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="whitespace-nowrap">
                <p className="text-xs font-bold text-brand-900 leading-none">Admin User</p>
                <p className="text-[10px] text-brand-500 mt-1">admin@avancon.com</p>
              </motion.div>
            )}
          </div>
          {!isCollapsed && (
            <motion.button 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="w-full mt-4 flex items-center justify-center gap-2 text-[10px] font-bold text-brand-500 hover:text-brand-900 transition-colors py-2 border-t border-brand-200 pt-4"
            >
              <LogOut size={12} />
              Logout Session
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
