import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Upload, 
  FileText, 
  CheckCircle2, 
  AlertCircle,
  FileCheck,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';

interface BOMItem {
  moduleId: string;
  moduleName: string;
  category: string;
  rw: string;
  preConfig: string;
  pitch: string;
  roller: string;
  rollerOptions: string;
  otuOption1: string;
  otuOption2: string;
  zl: string;
  stdLength: string;
  biDirectional: string;
  from: string;
  to: string;
  multiLevel: string;
  sectionQty: number;
  zoneQty: number;
  motorQty: number;
  sensorQty: number;
  unitPrice: number;
  requiredQty: number;
  totalPrice: number;
  subtotalLength: number;
}

const SALES_BOM_DATA: BOMItem[] = [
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

export default function AttachEngineeringBOM() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (!file) return;
    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        navigate('/quotations');
      }, 2000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-6">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600"
        >
          <CheckCircle2 size={48} />
        </motion.div>
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-brand-900">BOM Attached Successfully</h1>
          <p className="text-brand-500">Quotation status has been updated to 'Completed'</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 pb-32">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-brand-200 pb-6">
        <div className="space-y-1">
          <button 
            onClick={() => navigate(`/quotations/${id}`)}
            className="flex items-center gap-2 text-sm text-brand-500 hover:text-brand-900 transition-colors font-medium mb-4 group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            BACK TO DETAIL
          </button>
          <h1 className="text-3xl font-bold text-brand-900">Engineering BOM Attachment</h1>
          <p className="text-brand-500">Finalizing {id} with high-fidelity engineering alignment</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Input Form */}
        <div className="lg:col-span-1 space-y-6">
          <section className="bg-white rounded-3xl border-2 border-brand-200 p-8 shadow-sm space-y-6">
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-brand-900 uppercase tracking-wider flex items-center gap-2">
                <Upload size={20} className="text-brand-500" />
                Upload Final BOM
              </h2>
              
              <div 
                className={cn(
                  "border-2 border-dashed rounded-2xl p-8 transition-all flex flex-col items-center justify-center text-center gap-4 cursor-pointer",
                  file ? "border-green-300 bg-green-50/30" : "border-brand-200 hover:border-brand-900 bg-brand-50/30"
                )}
                onClick={() => document.getElementById('file-upload')?.click()}
              >
                <input 
                  id="file-upload"
                  type="file" 
                  className="hidden" 
                  accept=".pdf,.xlsx,.csv"
                  onChange={handleFileChange}
                />
                
                {file ? (
                  <>
                    <div className="p-4 bg-green-100 rounded-full text-green-600">
                      <FileCheck size={32} />
                    </div>
                    <div className="space-y-1">
                      <p className="font-bold text-brand-900 break-all">{file.name}</p>
                      <p className="text-xs text-brand-400 capitalize">{(file.size / 1024).toFixed(1)} KB • Ready to sync</p>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setFile(null); }}
                      className="text-xs font-bold text-red-500 hover:underline flex items-center gap-1"
                    >
                      <X size={14} /> Remove
                    </button>
                  </>
                ) : (
                  <>
                    <div className="p-4 bg-brand-100 rounded-full text-brand-400">
                      <Upload size={32} />
                    </div>
                    <div className="space-y-1">
                      <p className="font-bold text-brand-900">Drag & drop final BOM</p>
                      <p className="text-xs text-brand-400">PDF, XLSX, or CSV (Max 10MB)</p>
                    </div>
                    <span className="px-4 py-2 bg-brand-900 text-white text-[10px] font-black rounded-lg uppercase tracking-widest">
                      Browse Files
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[11px] font-black text-brand-400 uppercase tracking-widest block">
                Observations & Changes
              </label>
              <textarea 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Describe any adjustments made during engineering validation and the reasoning behind them..."
                className="w-full h-40 p-4 border-2 border-brand-100 rounded-2xl text-sm focus:outline-none focus:border-brand-900 transition-colors resize-none placeholder:text-brand-300"
              />
            </div>

            <button 
              onClick={handleSubmit}
              disabled={!file || isSubmitting}
              className="w-full h-14 bg-brand-900 text-white rounded-2xl font-black text-sm tracking-[0.2em] uppercase hover:bg-brand-800 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group shadow-xl"
            >
              {isSubmitting ? (
                "Processing Compliance..."
              ) : (
                <>
                  Submit Engineering BOM
                  <CheckCircle2 size={18} className="group-hover:scale-110 transition-transform" />
                </>
              )}
            </button>
          </section>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex gap-4">
            <AlertCircle className="text-amber-500 shrink-0" size={20} />
            <p className="text-xs text-amber-700 leading-relaxed font-medium">
              <strong className="block mb-1 text-amber-900 font-black uppercase tracking-wider">Final Approval</strong>
              Attaching an engineering BOM is a terminal action. This will mark the quotation as 'Completed' and freeze the layout for manufacturing dispatch.
            </p>
          </div>
        </div>

        {/* Right: Sales BOM Comparison Preview */}
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-3xl border border-brand-200 shadow-sm overflow-hidden flex flex-col h-full">
            <div className="p-8 border-b border-brand-100 bg-brand-50/30">
              <div className="flex items-center gap-3">
                <FileText className="text-brand-500" size={20} />
                <h2 className="text-md font-bold text-brand-900 uppercase tracking-wider">Sales BOM (Baseline)</h2>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead className="bg-brand-50/50 text-[9px] font-bold text-brand-400 uppercase tracking-wider border-b border-brand-100">
                  <tr>
                    <th className="px-4 py-3">Module Identity</th>
                    <th className="px-4 py-3 text-center">RW</th>
                    <th className="px-4 py-3 text-center">Pitch</th>
                    <th className="px-4 py-3">Roller</th>
                    <th className="px-4 py-3 text-center">ZL / Std Length</th>
                    <th className="px-4 py-3 text-center">Motor/Sensor</th>
                    <th className="px-4 py-3 text-center">Qty</th>
                    <th className="px-4 py-3 text-right">Total Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-50 text-[10px] font-medium text-brand-600">
                  {SALES_BOM_DATA.map((item, idx) => (
                    <tr key={idx} className="hover:bg-brand-50/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex flex-col">
                          <span className="font-bold text-brand-900">{item.moduleName}</span>
                          <span className="text-[8px] text-brand-400 font-mono">{item.moduleId}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">{item.rw}</td>
                      <td className="px-4 py-3 text-center">{item.pitch}</td>
                      <td className="px-4 py-3">{item.roller} ({item.rollerOptions})</td>
                      <td className="px-4 py-3 text-center font-mono">{item.zl} / {item.stdLength}</td>
                      <td className="px-4 py-3 text-center">M:{item.motorQty} / S:{item.sensorQty}</td>
                      <td className="px-4 py-3 text-center font-bold text-brand-900">{item.requiredQty}</td>
                      <td className="px-4 py-3 text-right font-black text-brand-900">€{item.totalPrice.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-auto p-6 bg-brand-50/50 border-t border-brand-100 flex justify-between items-center">
              <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">Total Sales BOM Value:</span>
              <span className="text-lg font-black text-brand-900">€4,200</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
