import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, UserCheck, Package, Info, ChevronDown, FileText } from 'lucide-react';
import { Customer } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const MOCK_CUSTOMERS: Customer[] = [
  { id: 'C-0923', name: 'Hans Mueller', company: 'Acme Logistics GmbH', email: 'logistics@acme.de', country: 'Germany', type: 'OEM', currency: 'EUR' },
  { id: 'C-0941', name: 'Sarah Jenkins', company: 'Global Port Services', email: 'ops@gps.com', country: 'United Kingdom', type: 'End Customer', currency: 'GBP' },
  { id: 'C-0850', name: 'Marcel Weber', company: 'Swiss Post Logistics', email: 'info@swisspost.ch', country: 'Switzerland', type: 'OEM', currency: 'CHF' },
];

export default function CreateQuotation() {
  const navigate = useNavigate();
  const [customerMode, setCustomerMode] = useState<'existing' | 'new'>('existing');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [newCustomer, setNewCustomer] = useState({
    company: '',
    name: '',
    type: 'OEM',
    currency: 'EUR',
    country: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [salesOfferId, setSalesOfferId] = useState('');
  const [description, setDescription] = useState('');
  const [salesOrderId, setSalesOrderId] = useState('');
  const [parcelSpecs, setParcelSpecs] = useState({
    maxLength: 600,
    maxWidth: 400,
    minLength: 125,
    minWidth: 125,
    maxWeight: 25,
    requiredSpeed: 1.2,
  });

  useEffect(() => {
    // Auto-generate ID: New-0000x (where x is random for demo)
    const randomNum = Math.floor(Math.random() * 9) + 1;
    setSalesOfferId(`New-0000${randomNum}`);
  }, []);

  const filteredCustomers = MOCK_CUSTOMERS.filter(c => 
    c.company.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isFormValid = () => {
    if (!salesOfferId || !description) return false;
    if (parcelSpecs.maxLength <= 0 || parcelSpecs.maxWidth <= 0 || parcelSpecs.minLength <= 0 || parcelSpecs.minWidth <= 0 || parcelSpecs.maxWeight <= 0) return false;
    
    if (customerMode === 'existing') return !!selectedCustomer;
    return !!(newCustomer.company && newCustomer.name && newCustomer.country);
  };

  const handleCreate = () => {
    if (!isFormValid()) return;
    // Logic to save
    navigate('/quotations/Q-2026-0XXX/builder');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1 p-8 max-w-6xl mx-auto w-full pb-32">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-brand-900">New Quotation</h1>
          <p className="text-sm text-brand-500 mt-1 uppercase tracking-wider">Configure project baseline</p>
        </div>

        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Quotation Basic Info */}
            <div className="bg-white p-6 rounded-2xl border border-brand-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-brand-900 font-bold uppercase tracking-widest text-xs">
                <FileText size={16} />
                <span>Quotation Information</span>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <InputField 
                  label="Sales Offer ID" 
                  value={salesOfferId} 
                  onChange={setSalesOfferId}
                  type="text"
                  placeholder="Search offer ID..."
                  icon={Search}
                  required
                />
                <InputField 
                  label="Description" 
                  value={description} 
                  onChange={setDescription}
                  type="text"
                  placeholder="Enter quotation name or description..."
                  required
                />
                <InputField 
                  label="Sales Order ID" 
                  value={salesOrderId} 
                  onChange={setSalesOrderId}
                  type="text"
                  placeholder="Search sales order..."
                  icon={Search}
                />
              </div>
            </div>

            {/* Parcel Specifications */}
            <div className="bg-white p-6 rounded-2xl border border-brand-200 shadow-sm space-y-6">
               <div className="flex items-center gap-2 text-brand-900 font-bold uppercase tracking-widest text-xs">
                <Package size={16} />
                <span>Parcel Specifications</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <InputField 
                  label="Max Length (mm)" 
                  value={parcelSpecs.maxLength} 
                  onChange={v => setParcelSpecs(s => ({...s, maxLength: Number(v)}))} 
                  required
                />
                <InputField 
                  label="Max Width (mm)" 
                  value={parcelSpecs.maxWidth} 
                  onChange={v => setParcelSpecs(s => ({...s, maxWidth: Number(v)}))} 
                  required
                />
                <InputField 
                  label="Min Length (mm)" 
                  value={parcelSpecs.minLength} 
                  onChange={v => setParcelSpecs(s => ({...s, minLength: Number(v)}))} 
                  required
                />
                <InputField 
                  label="Min Width (mm)" 
                  value={parcelSpecs.minWidth} 
                  onChange={v => setParcelSpecs(s => ({...s, minWidth: Number(v)}))} 
                  required
                />
                <InputField 
                  label="Max Weight (kg)" 
                  value={parcelSpecs.maxWeight} 
                  onChange={v => setParcelSpecs(s => ({...s, maxWeight: Number(v)}))} 
                  required
                />
                <div className="space-y-1.5 relative">
                  <label className="text-[10px] font-bold text-brand-500 uppercase tracking-widest ml-1">
                    Required Speed (m/s) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <CustomSelect 
                      value={parcelSpecs.requiredSpeed}
                      options={[0.33, 0.50, 0.75, 1.00, 1.20, 1.50]}
                      onChange={(val) => setParcelSpecs(s => ({...s, requiredSpeed: val}))}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-1 rounded-2xl border border-brand-200 shadow-sm overflow-hidden flex flex-col">
            {/* Mode Toggle */}
            <div className="flex bg-brand-50 p-1">
              <button
                onClick={() => setCustomerMode('existing')}
                className={cn(
                  "flex-1 py-2 text-xs font-black uppercase tracking-widest rounded-xl transition-all",
                  customerMode === 'existing' ? "bg-white text-brand-900 shadow-sm" : "text-brand-400 hover:text-brand-600"
                )}
              >
                Search Odoo
              </button>
              <button
                onClick={() => setCustomerMode('new')}
                className={cn(
                  "flex-1 py-2 text-xs font-black uppercase tracking-widest rounded-xl transition-all",
                  customerMode === 'new' ? "bg-white text-brand-900 shadow-sm" : "text-brand-400 hover:text-brand-600"
                )}
              >
                Create New Member
              </button>
            </div>

            <div className="p-5 space-y-4">
              <AnimatePresence mode="wait">
                {customerMode === 'existing' ? (
                  <motion.div
                    key="existing"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-4"
                  >
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-400" size={18} />
                      <input 
                        type="text" 
                        placeholder="Search Odoo customer by name or ID..."
                        className="w-full pl-10 pr-4 py-2.5 bg-brand-50 border border-brand-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-900 transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2 max-h-64 overflow-y-auto modern-scroll pr-2 pt-2">
                      {filteredCustomers.length > 0 ? filteredCustomers.map(customer => (
                        <button
                          key={customer.id}
                          onClick={() => setSelectedCustomer(customer)}
                          className={cn(
                            "w-full text-left p-4 rounded-xl border transition-all",
                            selectedCustomer?.id === customer.id 
                              ? 'border-brand-900 bg-brand-900 text-white shadow-md scale-[1.02]' 
                              : 'border-brand-100 hover:border-brand-200 hover:bg-brand-50 text-brand-900'
                          )}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-sm font-bold">{customer.company}</p>
                              <p className={cn("text-xs", selectedCustomer?.id === customer.id ? 'text-brand-300' : 'text-brand-500')}>
                                {customer.id} • {customer.name}
                              </p>
                            </div>
                            <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded",
                              selectedCustomer?.id === customer.id ? 'bg-brand-700 text-white' : 'bg-brand-100 text-brand-600'
                            )}>
                              {customer.country}
                            </span>
                          </div>
                        </button>
                      )) : (
                        <div className="text-center py-8 text-brand-400 text-sm italic">
                          No customers found in Odoo
                        </div>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="new"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-4">
                        <InputField label="Company Name" value={newCustomer.company} placeholder="e.g. Siemens AG" onChange={v => setNewCustomer(prev => ({...prev, company: v}))} type="text" />
                        <InputField label="Contact Name" value={newCustomer.name} placeholder="e.g. John Doe" onChange={v => setNewCustomer(prev => ({...prev, name: v}))} type="text" />
                        <InputField label="Country" value={newCustomer.country} placeholder="e.g. Germany" onChange={v => setNewCustomer(prev => ({...prev, country: v}))} type="text" />
                      </div>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-brand-500 uppercase tracking-widest ml-1">Type</label>
                            <select 
                              className="w-full px-4 py-2.5 bg-brand-50 border border-brand-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-900 transition-all font-mono"
                              value={newCustomer.type}
                              onChange={e => setNewCustomer(prev => ({...prev, type: e.target.value}))}
                            >
                              <option value="OEM">OEM</option>
                              <option value="End Customer">End Customer</option>
                            </select>
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-brand-500 uppercase tracking-widest ml-1">Currency</label>
                            <select 
                              className="w-full px-4 py-2.5 bg-brand-50 border border-brand-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-900 transition-all font-mono"
                              value={newCustomer.currency}
                              onChange={e => setNewCustomer(prev => ({...prev, currency: e.target.value}))}
                            >
                              <option value="EUR">EUR (€)</option>
                              <option value="USD">USD ($)</option>
                              <option value="GBP">GBP (£)</option>
                              <option value="CHF">CHF</option>
                            </select>
                          </div>
                        </div>
                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3 text-blue-700 h-[calc(100%-84px)]">
                          <Info size={16} className="shrink-0 mt-0.5" />
                          <p className="text-[10px] leading-relaxed">
                            Creating a customer here will automatically initiate a synchronization request to Odoo upon proceeding.
                            Make sure all details match exactly with the legal entity.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-brand-200 p-6 flex justify-between items-center z-50 backdrop-blur-lg bg-white/90 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
        <button
          onClick={() => navigate('/quotations')}
          className="px-8 py-3 rounded-xl font-bold text-sm tracking-widest bg-white border-2 border-brand-200 text-brand-600 hover:text-brand-900 hover:border-brand-900 transition-all active:scale-[0.98]"
        >
          SAVE AS DRAFT
        </button>
        
        <button
          disabled={!isFormValid()}
          onClick={handleCreate}
          className={cn(
            "px-10 py-3 rounded-xl font-bold text-sm tracking-widest flex items-center gap-2 transition-all shadow-lg active:scale-[0.98]",
            isFormValid() 
              ? 'bg-brand-900 text-white hover:bg-brand-800' 
              : 'bg-brand-200 text-brand-400 cursor-not-allowed shadow-none'
          )}
        >
          PROCEED TO BUILDER
          <ArrowRight size={18} />
        </button>
      </footer>
    </div>
  );
}

function CustomSelect({ value, options, onChange }: { value: number; options: number[]; onChange: (val: number) => void }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2.5 bg-brand-50 border border-brand-200 rounded-xl text-left text-sm font-mono focus:outline-none focus:ring-1 focus:ring-brand-900 flex justify-between items-center"
      >
        <span>{value.toFixed(2)} m/s</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown size={14} className="text-brand-400" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute w-full mt-2 bg-white border border-brand-200 rounded-xl shadow-xl z-20 overflow-hidden"
            >
              {options.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={cn(
                    "w-full px-4 py-3 text-left text-sm font-mono hover:bg-brand-100 transition-colors",
                    value === option ? "bg-brand-50 font-bold" : "text-brand-600"
                  )}
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                  }}
                >
                  {option.toFixed(2)} m/s
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function InputField({ 
  label, 
  value, 
  onChange, 
  type = "number", 
  disabled = false,
  placeholder = "",
  required = false,
  icon: Icon
}: { 
  label: string; 
  value: any; 
  onChange: (val: string) => void; 
  type?: string;
  disabled?: boolean;
  placeholder?: string;
  required?: boolean;
  icon?: any;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] font-bold text-brand-500 uppercase tracking-widest ml-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-400" size={16} />}
        <input 
          type={type}
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "w-full px-4 py-2.5 border border-brand-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-1 focus:ring-brand-900 transition-all",
            disabled ? "bg-brand-100 text-brand-400 cursor-not-allowed" : "bg-brand-50",
            Icon && "pl-10"
          )}
        />
      </div>
    </div>
  );
}
