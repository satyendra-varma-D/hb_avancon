import { Search, PlusCircle, Filter, MoreHorizontal, FileText } from 'lucide-react';
import { useState } from 'react';

interface Quotation {
  id: string;
  description: string;
  customer: string;
  region: string;
  salesOrderNo: string;
  createdDate: string;
  status: 'DRAFT' | 'COMPLETED' | 'SUBMITTED TO ODOO';
}

const INITIAL_QUOTATIONS: Quotation[] = [
  { id: 'Q-2026-0145', description: 'System for sorting electronics in...', customer: 'Acme Logistics', region: 'Germany', salesOrderNo: '-', createdDate: '20/04/2026', status: 'DRAFT' },
  { id: 'Q-2026-0142', description: 'Additional lines for regional...', customer: 'GPS', region: 'United Kingdom', salesOrderNo: 'S0-99281', createdDate: '15/04/2026', status: 'COMPLETED' },
  { id: 'Q-2026-0139', description: 'Full facility conveyor integration', customer: 'Swiss Post', region: 'Switzerland', salesOrderNo: 'S0-99105', createdDate: '10/04/2026', status: 'SUBMITTED TO ODOO' },
];

export default function Quotations() {
  const [quotations] = useState<Quotation[]>(INITIAL_QUOTATIONS);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.2em]">QUOTATIONS</p>
        <div className="flex justify-between items-center">
          <h2 className="text-4xl font-bold text-brand-900 tracking-tight">Quotations</h2>
          <button className="bg-brand-900 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-brand-800 transition-all shadow-md active:scale-[0.98]">
            <PlusCircle size={20} />
            New Quotation
          </button>
        </div>
        <p className="text-brand-500 text-sm font-medium">MANAGE YOUR CONVEYOR LAYOUT PROJECTS</p>
      </div>

      <div className="bg-white rounded-2xl border border-brand-200 shadow-soft overflow-hidden mt-8">
        <div className="p-6 border-b border-brand-100 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by Sales Offer ID, Description, or Customer..."
              className="w-full pl-12 pr-4 py-3 bg-brand-50 border border-brand-200 rounded-xl text-sm focus:outline-hidden focus:border-brand-900 transition-all font-medium"
            />
          </div>
          <button className="px-5 py-3 border border-brand-200 rounded-xl flex items-center gap-2 text-sm font-bold text-brand-600 hover:bg-brand-50 transition-all">
            <Filter size={18} />
            Filters
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-brand-50/50 border-b border-brand-100">
                <th className="px-6 py-4 text-[10px] font-bold text-brand-500 uppercase tracking-widest">SALES OFFER ID / DESCRIPTION</th>
                <th className="px-6 py-4 text-[10px] font-bold text-brand-500 uppercase tracking-widest text-center">CUSTOMER</th>
                <th className="px-6 py-4 text-[10px] font-bold text-brand-500 uppercase tracking-widest text-center">SALES ORDER NO.</th>
                <th className="px-6 py-4 text-[10px] font-bold text-brand-500 uppercase tracking-widest text-center">CREATED DATE</th>
                <th className="px-6 py-4 text-[10px] font-bold text-brand-500 uppercase tracking-widest text-center">STATUS</th>
                <th className="px-6 py-4 text-[10px] font-bold text-brand-500 uppercase tracking-widest text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100">
              {quotations.map((q) => (
                <tr key={q.id} className="hover:bg-brand-50/30 transition-colors">
                  <td className="px-6 py-6">
                    <p className="text-sm font-bold text-brand-900">{q.id}</p>
                    <p className="text-xs text-brand-400 font-medium mt-0.5">{q.description}</p>
                  </td>
                  <td className="px-6 py-6 text-center">
                    <p className="text-sm font-bold text-brand-900">{q.customer}</p>
                    <p className="text-xs text-brand-300 font-medium mt-0.5">{q.region}</p>
                  </td>
                  <td className="px-6 py-6 text-center text-sm font-medium text-brand-500">
                    {q.salesOrderNo}
                  </td>
                  <td className="px-6 py-6 text-center text-sm font-medium text-brand-500">
                    {q.createdDate}
                  </td>
                  <td className="px-6 py-6 text-center">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      q.status === 'SUBMITTED TO ODOO' ? 'bg-black text-white' :
                      q.status === 'COMPLETED' ? 'bg-white border-2 border-brand-100 text-brand-400' :
                      'bg-brand-100 text-brand-600'
                    }`}>
                      {q.status}
                    </span>
                  </td>
                  <td className="px-6 py-6 text-right">
                    <button className="p-2 text-brand-300 hover:text-brand-900 transition-colors">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
