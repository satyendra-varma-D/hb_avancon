import React, { useState, useEffect, useRef } from 'react';
import { Search, Plus, Filter, MoreHorizontal, ArrowUpRight, Archive, Edit3, Paperclip, ChevronRight } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { useNavigate } from 'react-router-dom';
import { Quotation, QuotationStatus } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const MOCK_QUOTATIONS: Quotation[] = [
  {
    id: 'Q-2026-0145',
    projectId: 'PRJ-1001',
    projectName: 'Warehouse Conveyor Line',
    description: 'System for sorting electronics in Frankfurt hub',
    salesOrderNo: '-',
    customer: {
      id: 'C-0923',
      name: 'Acme Logistics GmbH',
      company: 'Acme Logistics',
      email: 'logistics@acme.de',
      country: 'Germany',
      type: 'OEM',
      currency: 'EUR'
    },
    parcelSpecs: { maxLength: 600, maxWidth: 400, minLength: 125, minWidth: 125, maxWeight: 25, requiredSpeed: 1.2 },
    status: 'Draft',
    createdAt: '2026-04-20',
    updatedAt: '2026-04-30'
  },
  {
    id: 'Q-2026-0142',
    projectId: 'PRJ-1002',
    projectName: 'Sortation Center Expansion',
    description: 'Additional lines for regional distribution',
    salesOrderNo: 'SO-99281',
    customer: { id: 'C-0941', name: 'Global Port Services', company: 'GPS', email: 'ops@gps.com', country: 'United Kingdom', type: 'End Customer', currency: 'GBP' },
    parcelSpecs: { maxLength: 800, maxWidth: 500, minLength: 200, minWidth: 200, maxWeight: 50, requiredSpeed: 2.0 },
    status: 'Completed',
    createdAt: '2026-04-15',
    updatedAt: '2026-04-28'
  },
  {
    id: 'Q-2026-0139',
    projectId: 'PRJ-0998',
    projectName: 'Distribution Hub B',
    description: 'Full facility conveyor integration',
    salesOrderNo: 'SO-99105',
    customer: { id: 'C-0850', name: 'Swiss Post Logistics', company: 'Swiss Post', email: 'info@swisspost.ch', country: 'Switzerland', type: 'OEM', currency: 'CHF' },
    parcelSpecs: { maxLength: 400, maxWidth: 300, minLength: 100, minWidth: 100, maxWeight: 15, requiredSpeed: 0.8 },
    status: 'Submitted to Odoo',
    createdAt: '2026-04-10',
    updatedAt: '2026-04-25'
  }
];

export default function QuotationsList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [quotations, setQuotations] = useState(MOCK_QUOTATIONS);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  const handleArchive = (id: string) => {
    setOpenMenuId(null);
    if (confirm('Are you sure you want to archive this quotation?')) {
      setQuotations(prev => prev.map(q => q.id === id ? { ...q, status: 'Archived' } : q));
    }
  };

  const filteredQuotations = quotations.filter(q => 
    q.status !== 'Archived' && (
      q.description?.toLowerCase().includes(search.toLowerCase()) || 
      q.id.toLowerCase().includes(search.toLowerCase()) ||
      q.customer.company.toLowerCase().includes(search.toLowerCase())
    )
  );

  const ActionMenu = ({ quote }: { quote: Quotation }) => {
    const isOpen = openMenuId === quote.id;

    return (
      <div className="relative" ref={isOpen ? menuRef : null}>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setOpenMenuId(isOpen ? null : quote.id);
          }}
          className={cn(
            "p-2 text-brand-400 hover:text-brand-900 rounded-lg hover:bg-brand-100 transition-all active:scale-95",
            isOpen && "bg-brand-100 text-brand-900"
          )}
        >
          <MoreHorizontal size={20} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="absolute right-0 top-full mt-2 w-56 bg-white border border-brand-200 rounded-xl shadow-2xl z-[100] py-2 overflow-hidden"
            >
              {quote.status === 'Draft' && (
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(`/quotations/${quote.id}/builder`); }}
                  className="w-full px-4 py-2.5 text-left text-sm font-medium text-brand-700 hover:bg-brand-50 hover:text-brand-900 flex items-center justify-between group"
                >
                  Continue setup
                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                </button>
              )}

              {quote.status === 'Submitted to Odoo' && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate(`/quotations/${quote.id}/builder`); }}
                    className="w-full px-4 py-2.5 text-left text-sm font-medium text-brand-700 hover:bg-brand-50 hover:text-brand-900 flex items-center justify-between group"
                  >
                    Edit
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate(`/quotations/${quote.id}/engineering`); }}
                    className="w-full px-4 py-2.5 text-left text-sm font-medium text-brand-700 hover:bg-brand-50 hover:text-brand-900 flex items-center justify-between group"
                  >
                    Attach Engineering BOM
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                  </button>
                </>
              )}

              <div className="h-px bg-brand-100 my-1 mx-2" />
              
              <button
                onClick={(e) => { e.stopPropagation(); handleArchive(quote.id); }}
                className="w-full px-4 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50 flex items-center justify-between group"
              >
                Archive Record
                <Archive size={14} className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex items-end justify-between border-b border-brand-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-900">Quotations</h1>
          <p className="text-sm text-brand-500 mt-1 uppercase tracking-wider">Manage your conveyor layout projects</p>
        </div>
        <button 
          onClick={() => navigate('/quotations/new')}
          className="bg-brand-900 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-brand-800 transition-all shadow-sm active:scale-95"
        >
          <Plus size={18} />
          <span>New Quotation</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-brand-200">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by Sales Offer ID, Description, or Customer..."
            className="w-full pl-10 pr-4 py-2 border border-brand-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-900 bg-brand-50/50"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="px-3 py-2 border border-brand-200 rounded-lg text-sm font-medium text-brand-600 flex items-center gap-2 hover:bg-brand-50">
          <Filter size={16} />
          <span>Filters</span>
        </button>
      </div>

      {/* List */}
      <div className="bg-white rounded-xl border border-brand-200 shadow-sm relative">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-brand-50 border-b border-brand-200">
              <th className="px-6 py-4 text-xs font-semibold text-brand-500 uppercase tracking-wider">Sales Offer ID / Description</th>
              <th className="px-6 py-4 text-xs font-semibold text-brand-500 uppercase tracking-wider">Customer</th>
              <th className="px-6 py-4 text-xs font-semibold text-brand-500 uppercase tracking-wider">Sales Order No.</th>
              <th className="px-6 py-4 text-xs font-semibold text-brand-500 uppercase tracking-wider">Created Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-brand-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-brand-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-100">
            {filteredQuotations.map((quote) => (
              <tr 
                key={quote.id} 
                className={cn(
                  "hover:bg-brand-50/50 cursor-pointer group transition-colors",
                  openMenuId === quote.id ? "bg-white relative z-50 ring-1 ring-brand-200" : "relative z-0"
                )}
                onClick={() => {
                  if (quote.status === 'Draft') {
                    navigate(`/quotations/${quote.id}/builder`);
                  } else {
                    navigate(`/quotations/${quote.id}`);
                  }
                }}
              >
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-brand-900 group-hover:underline underline-offset-4">{quote.id}</span>
                    <span className="text-xs text-brand-500 line-clamp-1 max-w-[200px]">{quote.description}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-brand-700">
                  <div className="flex flex-col">
                    <span className="font-medium">{quote.customer.company}</span>
                    <span className="text-xs text-brand-400">{quote.customer.country}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-brand-500 font-mono">
                  {quote.salesOrderNo || '-'}
                </td>
                <td className="px-6 py-4 text-sm text-brand-500 font-mono">
                  {formatDate(quote.createdAt)}
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={quote.status} />
                </td>
                <td className="px-6 py-4 text-right">
                  <ActionMenu quote={quote} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
