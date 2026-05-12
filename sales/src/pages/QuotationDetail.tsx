import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Archive, 
  Edit3, 
  Paperclip, 
  Calendar, 
  Building2, 
  BadgeEuro, 
  Box, 
  Package,
  ChevronRight,
  ArrowDownToLine,
  FileText
} from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { Quotation } from '../types';
import { cn } from '../lib/utils';

const BOM_DATA = [
  { 
    moduleId: 'MOD-001',
    moduleName: 'ZPC Straight',
    category: 'ZPC', 
    rw: '435', 
    preConfig: 'Standard', 
    pitch: '55', 
    roller: 'PA', 
    rollerOptions: 'Multi', 
    otuOption1: '-',
    otuOption2: '-',
    conveyorNumber: 'C-01',
    zl: '550', 
    stdLength: '1100', 
    biDirectional: 'No', 
    from: '700', 
    to: '700', 
    multiLevel: 'No', 
    sectionQty: 1, 
    zoneQty: 2, 
    motorQty: 1, 
    sensorQty: 2, 
    unitPrice: 450, 
    requiredQty: 4, 
    totalPrice: 1800, 
    subtotalLength: 4.4 
  },
  { 
    moduleId: 'MOD-002',
    moduleName: 'OTU Merger',
    category: 'OTU', 
    rw: '525', 
    preConfig: 'Merger30', 
    pitch: '75', 
    roller: 'TPU', 
    rollerOptions: 'Spacer', 
    otuOption1: 'Standard',
    otuOption2: 'Left',
    conveyorNumber: 'C-02',
    zl: '825', 
    stdLength: '1650', 
    biDirectional: 'Yes', 
    from: '700', 
    to: '700', 
    multiLevel: 'No', 
    sectionQty: 1, 
    zoneQty: 1, 
    motorQty: 4, 
    sensorQty: 1, 
    unitPrice: 1200, 
    requiredQty: 2, 
    totalPrice: 2400, 
    subtotalLength: 3.3 
  },
];

// Reuse mock data for now - in real app would fetch by ID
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

export default function QuotationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const quote = MOCK_QUOTATIONS.find(q => q.id === id);

  if (!quote) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-xl font-bold text-brand-900">Quotation not found</h2>
        <button 
          onClick={() => navigate('/quotations')}
          className="mt-4 text-brand-600 hover:underline"
        >
          Back to list
        </button>
      </div>
    );
  }

  const handleArchive = () => {
    if (confirm('Are you sure you want to archive this quotation?')) {
      navigate('/quotations');
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 pb-32">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-4">
          <button 
            onClick={() => navigate('/quotations')}
            className="flex items-center gap-2 text-sm text-brand-500 hover:text-brand-900 transition-colors font-medium group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            BACK TO QUOTATIONS
          </button>
          
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <h1 className="text-4xl font-bold tracking-tight text-brand-900">{quote.id}</h1>
              <StatusBadge status={quote.status} className="px-4 py-1.5 text-xs" />
            </div>
            <p className="text-lg text-brand-500 font-medium">{quote.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {quote.status === 'Submitted to Odoo' && (
            <>
              <button 
                onClick={() => navigate(`/quotations/${id}/builder`)}
                className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-brand-200 text-brand-700 rounded-xl font-bold text-xs tracking-widest hover:border-brand-900 hover:text-brand-900 transition-all active:scale-95 shadow-sm"
              >
                <Edit3 size={16} />
                EDIT LAYOUT
              </button>
              
              <button 
                onClick={() => navigate(`/quotations/${id}/engineering`)}
                className="flex items-center gap-2 px-6 py-3 bg-brand-50 border-2 border-brand-200 text-brand-900 rounded-xl font-bold text-xs tracking-widest hover:bg-brand-100 transition-all active:scale-95 shadow-sm"
              >
                <Paperclip size={16} />
                ATTACH BOM
              </button>
            </>
          )}

          <button 
            onClick={handleArchive}
            className="p-3 bg-white border-2 border-brand-200 text-brand-400 rounded-xl hover:text-red-500 hover:border-red-500 transition-all active:scale-95 shadow-sm"
            title="Archive"
          >
            <Archive size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="col-span-2 space-y-8">
          {/* Customer Card */}
          <section className="bg-white rounded-3xl border border-brand-200 p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-brand-100 pb-4">
              <div className="p-2 bg-brand-50 rounded-lg text-brand-600">
                <Building2 size={20} />
              </div>
              <h2 className="text-lg font-bold text-brand-900 uppercase tracking-wider">Customer Information</h2>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-brand-300 uppercase tracking-[0.2em]">Full Name</span>
                  <p className="font-bold text-brand-900">{quote.customer.name}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-brand-300 uppercase tracking-[0.2em]">Company</span>
                  <p className="font-bold text-brand-900">{quote.customer.company}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-brand-300 uppercase tracking-[0.2em]">Contact Email</span>
                  <p className="text-brand-600 border-b border-brand-100 pb-1 inline-block">{quote.customer.email}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-brand-300 uppercase tracking-[0.2em]">Country</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🇩🇪</span>
                    <p className="font-bold text-brand-900">{quote.customer.country}</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-brand-300 uppercase tracking-[0.2em]">Business Type</span>
                  <span className="px-2 py-0.5 bg-brand-50 text-brand-600 text-[10px] font-bold rounded uppercase tracking-wider border border-brand-100">
                    {quote.customer.type}
                  </span>
                </div>
                <div className="space-y-1">
                   <span className="text-[10px] font-black text-brand-300 uppercase tracking-[0.2em]">Project Reference</span>
                   <p className="font-mono text-sm text-brand-500 font-bold">{quote.projectId}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Parcel Specs Card */}
          <section className="bg-white rounded-3xl border border-brand-200 p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-brand-100 pb-4">
              <div className="p-2 bg-brand-50 rounded-lg text-brand-600">
                <Package size={20} />
              </div>
              <h2 className="text-lg font-bold text-brand-900 uppercase tracking-wider">Parcel Specifications</h2>
            </div>

            <div className="grid grid-cols-4 gap-4">
              <div className="bg-brand-50/50 p-4 rounded-2xl border border-brand-100 space-y-2">
                <span className="text-[9px] font-black text-brand-400 uppercase tracking-widest block">Max Dimensions</span>
                <p className="text-lg font-bold text-brand-900 whitespace-nowrap">{quote.parcelSpecs.maxLength} <span className="text-xs text-brand-400 font-normal">×</span> {quote.parcelSpecs.maxWidth} <span className="text-xs text-brand-400">mm</span></p>
              </div>
              <div className="bg-brand-50/50 p-4 rounded-2xl border border-brand-100 space-y-2">
                <span className="text-[9px] font-black text-brand-400 uppercase tracking-widest block">Min Dimensions</span>
                <p className="text-lg font-bold text-brand-900 whitespace-nowrap">{quote.parcelSpecs.minLength} <span className="text-xs text-brand-400 font-normal">×</span> {quote.parcelSpecs.minWidth} <span className="text-xs text-brand-400">mm</span></p>
              </div>
              <div className="bg-brand-50/50 p-4 rounded-2xl border border-brand-100 space-y-2">
                <span className="text-[9px] font-black text-brand-400 uppercase tracking-widest block">Max Weight</span>
                <p className="text-lg font-bold text-brand-900 whitespace-nowrap">{quote.parcelSpecs.maxWeight} <span className="text-xs text-brand-400">kg</span></p>
              </div>
              <div className="bg-brand-50/50 p-4 rounded-2xl border border-brand-100 space-y-2">
                <span className="text-[9px] font-black text-brand-400 uppercase tracking-widest block">Required Speed</span>
                <p className="text-lg font-bold text-brand-900 whitespace-nowrap">{quote.parcelSpecs.requiredSpeed} <span className="text-xs text-brand-400">m/s</span></p>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar info */}
        <div className="space-y-6">
          <div className="bg-brand-900 text-white rounded-3xl p-8 shadow-xl space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                 <Calendar className="text-brand-300" size={18} />
                 <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-brand-400 uppercase tracking-widest">Created Date</span>
                    <span className="text-sm font-bold">{quote.createdAt.split('-').reverse().join('/')}</span>
                 </div>
              </div>
              <div className="flex items-center gap-3">
                 <BadgeEuro className="text-brand-300" size={18} />
                 <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-brand-400 uppercase tracking-widest">Quote Currency</span>
                    <span className="text-sm font-bold">{quote.customer.currency} (EUR Central)</span>
                 </div>
              </div>
              <div className="flex items-center gap-3">
                 <Box className="text-brand-300" size={18} />
                 <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-brand-400 uppercase tracking-widest">Sales Order No.</span>
                    <span className="text-sm font-bold font-mono tracking-tighter">{quote.salesOrderNo === '-' ? 'Not Generated' : quote.salesOrderNo}</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOM Summary Section */}
      <section className="bg-white rounded-3xl border border-brand-200 shadow-sm overflow-hidden flex flex-col">
        <div className="p-8 border-b border-brand-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brand-50 rounded-lg text-brand-600">
              <FileText size={20} />
            </div>
            <h2 className="text-lg font-bold text-brand-900 uppercase tracking-wider">Bill of Materials (BOM)</h2>
          </div>

          <button className="px-5 py-2.5 border border-brand-200 rounded-xl text-xs font-bold text-brand-600 flex items-center gap-2 hover:bg-brand-50 transition-colors shadow-sm bg-white">
            <ArrowDownToLine size={16} />
            EXPORT PDF
          </button>
        </div>

        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-brand-200">
          <table className="w-full text-left border-collapse min-w-[1400px]">
            <thead>
              <tr className="bg-brand-900 text-white text-[9px] font-bold uppercase tracking-widest divide-x divide-brand-800">
                <th colSpan={3} className="px-4 py-2 text-center">Identity & Tracking</th>
                <th colSpan={6} className="px-4 py-2 text-center">General Configuration</th>
                <th colSpan={2} className="px-4 py-2 text-center">Geometry Details</th>
                <th colSpan={2} className="px-4 py-2 text-center">Conveying height</th>
                <th colSpan={1} className="px-4 py-2 text-center">Levels</th>
                <th colSpan={2} className="px-4 py-2 text-center">OTU OPTIONS</th>
                <th colSpan={4} className="px-4 py-2 text-center">Quantities</th>
                <th colSpan={3} className="px-4 py-2 text-center">Pricing & Totals</th>
              </tr>
              <tr className="bg-brand-50/50 border-b border-brand-200 text-[9px] font-bold text-brand-400 uppercase tracking-wider divide-x divide-brand-200">
                <th className="px-3 py-3 text-center">"Conveyor Number"</th>
                <th className="px-3 py-3 sticky left-0 bg-brand-50 z-10 min-w-[180px]">Module name and ID</th>
                <th className="px-3 py-3">Category</th>
                
                <th className="px-3 py-3 text-center">RW</th>
                <th className="px-3 py-3">Pre-configuration</th>
                <th className="px-3 py-3 text-center">PITCH</th>
                <th className="px-3 py-3">Roller</th>
                <th className="px-3 py-3">Roller_options</th>
                
                <th className="px-3 py-3 text-center">ZL</th>
                <th className="px-3 py-3 text-center">Standard Length</th>
                <th className="px-3 py-3 text-center">Bi_directional</th>
                
                <th className="px-3 py-3 text-center">From</th>
                <th className="px-3 py-3 text-center">To</th>
                
                <th className="px-3 py-3 text-center">Multi_level</th>

                <th className="px-3 py-3 text-center">OTU OPTION1</th>
                <th className="px-3 py-3 text-center">OTU OPTION2</th>
                
                <th className="px-3 py-3 text-center">Section qty</th>
                <th className="px-3 py-3 text-center">Zone qty</th>
                <th className="px-3 py-3 text-center">Motor qty</th>
                <th className="px-3 py-3 text-center">Sensor Qty</th>
                
                <th className="px-3 py-3 text-right">BOM Unit price</th>
                <th className="px-3 py-3 text-center">Required qty</th>
                <th className="px-3 py-3 text-right">BOM Unit Total</th>
                <th className="px-3 py-3 text-center">Subtotal Length(M)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100 text-[10px] font-medium text-brand-600">
              {BOM_DATA.map((item, idx) => (
                <tr key={idx} className="hover:bg-brand-50/50 transition-colors divide-x divide-brand-100 group">
                  <td className="px-3 py-3 text-center font-mono text-brand-900 bg-brand-50/10">C-{idx+1}</td>
                  <td className="px-3 py-3 sticky left-0 bg-white group-hover:bg-brand-50 transition-colors">
                    <div className="flex flex-col">
                      <span className="font-bold text-brand-900 uppercase tracking-tight">{item.moduleName}</span>
                      <span className="text-[8px] text-brand-400 font-mono">{item.moduleId}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3 font-bold">{item.category}</td>
                  
                  <td className="px-3 py-3 text-center">{item.rw}</td>
                  <td className="px-3 py-3 text-[9px]"><span className="bg-brand-100 px-1 py-0.5 rounded text-brand-800">{item.preConfig}</span></td>
                  <td className="px-3 py-3 text-center">{item.pitch}</td>
                  <td className="px-3 py-3">{item.roller}</td>
                  <td className="px-3 py-3">{item.rollerOptions}</td>
                  
                  <td className="px-3 py-3 text-center">{item.zl}</td>
                  <td className="px-3 py-3 text-center">{item.stdLength}</td>
                  <td className="px-3 py-3 text-center">{item.biDirectional}</td>
                  
                  <td className="px-3 py-3 text-center">{item.from}</td>
                  <td className="px-3 py-3 text-center">{item.to}</td>
                  
                  <td className="px-3 py-3 text-center">{item.multiLevel}</td>

                  <td className="px-3 py-3 text-center font-bold">{item.otuOption1}</td>
                  <td className="px-3 py-3 text-center font-bold">{item.otuOption2}</td>
                  
                  <td className="px-3 py-3 text-center font-bold text-brand-900">{item.sectionQty}</td>
                  <td className="px-3 py-3 text-center font-bold text-brand-900">{item.zoneQty}</td>
                  <td className="px-3 py-3 text-center font-bold text-brand-900">{item.motorQty}</td>
                  <td className="px-3 py-3 text-center font-bold text-brand-900">{item.sensorQty}</td>
                  
                  <td className="px-3 py-3 text-right">€{item.unitPrice.toLocaleString()}</td>
                  <td className="px-3 py-3 text-center font-bold text-brand-900">{item.requiredQty}</td>
                  <td className="px-3 py-3 text-right font-black text-brand-900">€{item.totalPrice.toLocaleString()}</td>
                  <td className="px-3 py-3 text-center font-mono text-brand-900 bg-brand-50/30">{item.subtotalLength} M</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
