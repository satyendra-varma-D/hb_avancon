import { Globe, Database, Shield, Zap, Bell, CheckCircle2, Cloud, HardDrive, RefreshCcw, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { ConfigSettings } from '../types';

import logo from '../assets/avancon_logo.svg';

function UnitDropdown({ label, options }: { label: string; options: string[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(options[0]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="space-y-2 relative" ref={dropdownRef}>
      <label className="text-sm font-semibold text-brand-700">{label}</label>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 bg-brand-50 border border-brand-200 rounded-xl focus:outline-hidden focus:border-brand-900 transition-all font-medium text-left flex items-center justify-between group"
      >
        <span className="text-brand-900">{selected}</span>
        <ChevronDown size={16} className={`text-brand-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 left-0 right-0 top-full mt-2 bg-white border border-brand-200 rounded-xl shadow-xl overflow-hidden"
          >
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => {
                  setSelected(opt);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-2 text-left text-sm font-bold transition-colors ${
                  selected === opt 
                    ? 'bg-brand-900 text-white' 
                    : 'text-brand-500 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                {opt}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function GlobalSettings() {
  const [activeSubTab, setActiveSubTab] = useState('general');
  const [settings, setSettings] = useState<ConfigSettings>({
    appName: 'Avancon Configurator',
    defaultModuleType: 'Conveyor',
    allowCustomSpecs: true,
    themeMode: 'light',
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const sections = [
    { id: 'general', label: 'General Configuration', icon: Globe },
    { id: 'odoo', label: 'Odoo Integration', icon: Cloud },
    { id: 'aps', label: 'APS Connection', icon: Database },
  ];

  const renderSectionContent = () => {
    switch (activeSubTab) {
      case 'general':
        return (
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-brand-900 uppercase tracking-widest font-mono">Environment Branding</h3>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-brand-700">Application Instance Name</label>
                <input
                  type="text"
                  value={settings.appName}
                  onChange={(e) => setSettings({ ...settings, appName: e.target.value })}
                  className="w-full px-4 py-3 bg-brand-50 border border-brand-200 rounded-xl focus:outline-hidden focus:border-brand-900 transition-all font-medium"
                />
              </div>
              <div className="space-y-2 pt-2">
                <label className="text-sm font-semibold text-brand-700">Company Logo</label>
                <div className="flex items-center gap-4 p-4 bg-brand-50 border border-brand-200 border-dashed rounded-xl overflow-hidden">
                  <div className="w-20 h-12 bg-white rounded-lg flex items-center justify-center p-2 border border-brand-100 shadow-sm shrink-0">
                    <img src={logo} alt="Preview" className="h-full w-full object-contain grayscale opacity-80" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-brand-900 truncate">avancon_logo.svg</p>
                  </div>
                  <button className="px-4 py-2 bg-white border border-brand-200 rounded-xl text-[10px] font-bold text-brand-600 shadow-xs hover:bg-brand-50 transition-all shrink-0">
                    Replace
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-brand-100 space-y-6">
              <h3 className="text-sm font-bold text-brand-900 uppercase tracking-widest font-mono">Default Measurement Units</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <UnitDropdown label="Length Unit" options={['Millimeters (mm)', 'Centimeters (cm)', 'Inches (in)']} />
                <UnitDropdown label="Width Unit" options={['Millimeters (mm)', 'Centimeters (cm)']} />
                <UnitDropdown label="Height Unit" options={['Millimeters (mm)']} />
              </div>
            </div>
          </div>
        );
      case 'odoo':
        return (
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-brand-900 uppercase tracking-widest font-mono">Odoo ERP Connection</h3>
                <div className="flex items-center gap-2 px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-[10px] font-bold border border-gray-200">
                  <div className="w-1 h-1 bg-gray-400 rounded-full" />
                  CONNECTED
                </div>
              </div>
              
              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-brand-700">API Endpoint URL</label>
                  <input type="text" className="w-full px-4 py-3 bg-brand-50 border border-brand-200 rounded-xl font-mono text-xs" defaultValue="https://avancon.odoo.com/api/v4" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-brand-700">API Key / Secret</label>
                  <input type="password" title="API Key" className="w-full px-4 py-3 bg-brand-50 border border-brand-200 rounded-xl text-sm" defaultValue="••••••••••••••••" />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-brand-100">
               <div className="flex items-center justify-between p-6 bg-brand-50 rounded-2xl border border-brand-100">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-white shadow-sm rounded-xl flex items-center justify-center text-brand-600">
                      <RefreshCcw size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-900">Synchronization Status</p>
                      <p className="text-xs text-brand-500 mt-1">Last successful sync: Today, 08:30 AM (Europe/Zurich)</p>
                    </div>
                  </div>
                  <button className="px-6 py-2.5 bg-brand-900 text-white rounded-xl font-bold text-xs hover:bg-brand-800 transition-all flex items-center gap-2">
                    Trigger Manual Sync
                  </button>
               </div>
            </div>
          </div>
        );
      case 'aps':
        return (
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-brand-900 uppercase tracking-widest font-mono">Autodesk APS (Forge) Connection</h3>
              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-brand-700">APS Client ID</label>
                  <input type="text" className="w-full px-4 py-3 bg-brand-50 border border-brand-200 rounded-xl font-mono text-xs" defaultValue="av-aps-prod-00x82" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-brand-700">APS Client Secret</label>
                  <input type="password" title="Client Secret" className="w-full px-4 py-3 bg-brand-50 border border-brand-200 rounded-xl text-sm" defaultValue="••••••••••••••••••••••••" />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-brand-100 space-y-6">
               <h3 className="text-sm font-bold text-brand-900 uppercase tracking-widest font-mono">Cloud Storage (OSS)</h3>
               <div className="space-y-2">
                  <label className="text-sm font-semibold text-brand-700">Persistent Bucket Configuration</label>
                  <input type="text" className="w-full px-4 py-3 bg-brand-50 border border-brand-200 rounded-xl font-mono text-xs" defaultValue="avancon-prod-persistent-models-v2" />
               </div>
            </div>

            <div className="pt-6 border-t border-brand-100">
               <div className="grid grid-cols-1 gap-6">
                  <div className="p-6 bg-brand-50 rounded-2xl border border-brand-100">
                    <p className="text-[10px] font-bold text-brand-400 uppercase tracking-widest">Token Balance</p>
                    <p className="text-2xl font-bold text-brand-900 mt-2">1,248.5 <span className="text-sm font-medium text-brand-500">Credits</span></p>
                  </div>
               </div>
               <button className="w-full mt-6 py-3 border border-brand-200 rounded-xl text-xs font-bold text-brand-600 hover:bg-brand-50 transition-all">
                 View Activity Log History
               </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-brand-900 tracking-tight">Global System Settings</h2>
          <p className="text-brand-500 text-sm mt-1">Configure environment-wide parameters for the configurator engine.</p>
        </div>
        <button
          onClick={handleSave}
          className="bg-brand-900 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-brand-800 transition-all active:scale-[0.98] shadow-md"
        >
          {saved ? <CheckCircle2 size={18} /> : null}
          {saved ? 'Changes Applied' : 'Save System Settings'}
        </button>
      </div>

      <div className="space-y-6">
        {/* Horizontal Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-brand-100 pb-px">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSubTab(section.id)}
              className={`flex items-center gap-2 px-6 py-3 transition-all text-sm font-bold relative ${
                section.id === activeSubTab
                  ? 'text-brand-900'
                  : 'text-brand-400 hover:text-brand-600'
              }`}
            >
              <section.icon size={16} />
              {section.label}
              {section.id === activeSubTab && (
                <motion.div 
                  layoutId="activeTabIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-900" 
                />
              )}
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="bg-white rounded-2xl border border-brand-200 p-8 shadow-soft">
          {renderSectionContent()}
        </div>
      </div>
    </div>
  );
}
