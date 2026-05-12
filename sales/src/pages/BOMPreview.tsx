import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowDownToLine, Send, CheckCircle2, 
  RotateCw, ShieldCheck, Database, Info,
  ArrowLeft
} from 'lucide-react';
import { cn } from '../lib/utils';
import { StatusBadge } from '../components/StatusBadge';

export default function BOMPreview() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isSyncing, setIsSyncing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setIsSuccess(true);
      // Brief delay to show success before redirecting
      setTimeout(() => {
        navigate('/quotations');
      }, 1500);
    }, 2000);
  };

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

  const total = BOM_DATA.reduce((sum, item) => sum + item.totalPrice, 0);

  return (
    <div className="flex flex-col h-full bg-white relative">
      <div className="flex-1 overflow-auto p-4 md:p-8 space-y-8 pb-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between border-b border-brand-200 pb-8 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight text-brand-900">Sales BOM</h1>
              <StatusBadge status={isSuccess ? 'Submitted to Odoo' : 'Draft'} />
            </div>
            <p className="text-sm text-brand-500 uppercase tracking-widest font-medium">Detailed itemization for Odoo synchronization</p>
          </div>

          <div className="flex items-center gap-4 flex-wrap">
            <div className="bg-brand-900 text-white px-6 py-3 rounded-2xl shadow-xl flex flex-col items-end min-w-[220px]">
              <p className="text-[9px] font-bold text-brand-300 uppercase tracking-widest">Total Quotation Value</p>
              <div className="text-2xl font-bold tracking-tighter">€{total.toLocaleString()}</div>
            </div>
            <button className="px-5 py-3 border border-brand-200 rounded-xl text-xs font-bold text-brand-600 flex items-center gap-2 hover:bg-brand-50 transition-colors shadow-sm bg-white">
              <ArrowDownToLine size={16} />
              EXPORT PDF
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-brand-200 shadow-sm overflow-hidden flex flex-col">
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
                  <th className="px-3 py-3 sticky left-0 bg-white z-10 border-r-0 min-w-[180px]">Module name and ID</th>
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
                  <tr key={idx} className="hover:bg-brand-50/50 transition-colors divide-x divide-brand-100">
                    <td className="px-3 py-3 text-center font-mono text-brand-900 bg-brand-50/10">C-{idx+1}</td>
                    <td className="px-3 py-3 sticky left-0 bg-white group-hover:bg-brand-50/50 transition-colors">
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
        </div>
      </div>

      {/* Footer Nav */}
      <div className="bg-white border-t border-brand-200 p-6 px-8 flex justify-between items-center z-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(`/quotations/${id}/builder`)}
            className="px-8 py-3 bg-brand-50 text-brand-900 rounded-xl font-bold text-[11px] tracking-widest hover:bg-brand-100 transition-all active:scale-95 uppercase flex items-center gap-2 border border-brand-200"
          >
            <ArrowLeft size={14} />
            Back to Layout
          </button>
          <button 
            onClick={() => navigate('/quotations')}
            className="px-8 py-3 bg-white border-2 border-brand-100 rounded-xl font-bold text-[11px] tracking-widest text-brand-400 hover:text-brand-900 hover:border-brand-900 transition-all active:scale-95 uppercase"
          >
            Save as Draft
          </button>
        </div>
        <button 
          onClick={handleSync}
          disabled={isSyncing || isSuccess}
          className={cn(
            "px-8 py-3 rounded-xl font-bold text-[11px] tracking-widest hover:bg-brand-800 transition-all active:scale-95 uppercase flex items-center gap-3 shadow-[0_10px_20px_-5px_rgba(0,0,0,0.3)] group min-w-[200px] justify-center",
            isSuccess ? "bg-emerald-600 text-white" : "bg-brand-900 text-white"
          )}
        >
          {isSyncing ? (
            <>
              <RotateCw size={14} className="animate-spin" />
              Syncing to Odoo...
            </>
          ) : isSuccess ? (
            <>
              <CheckCircle2 size={14} />
              Submitted to Odoo
            </>
          ) : (
            <>
              Send to Odoo
              <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
