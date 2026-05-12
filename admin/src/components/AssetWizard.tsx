import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, ArrowRight, Save, X, Info, HelpCircle, 
  Upload, FileText, CheckCircle2, ChevronDown, ChevronRight,
  Zap, Filter, Layout, Database, ShoppingCart, Activity, Trash2, PlusCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Asset, Parameter, ParcelConstraints, AssetCategory, AssetStatus } from '../types';

interface AssetWizardProps {
  asset?: Asset;
  isSidebarCollapsed?: boolean;
  onSave: (asset: Partial<Asset>) => void;
  onCancel: () => void;
}

const STEPS = [
  { id: 1, name: 'Basic & CAD Source' },
  { id: 2, name: 'Extract Parameters' },
  { id: 3, name: 'Variant Configuration' },
  { id: 4, name: 'Parcel Constraints' },
  { id: 5, name: 'Connection Rules' },
  { id: 6, name: 'ERP Mapping' },
];

export default function AssetWizard({ asset, isSidebarCollapsed, onSave, onCancel }: AssetWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<Asset>>(
    asset || {
      name: '',
      id: '', // Asset Code
      category: 'Straight',
      description: '',
      status: 'Draft',
      variantsCount: 0,
      connectionRules: { defined: false, count: 0 },
      odooMapping: { mapped: false },
      lastUpdated: { at: new Date().toLocaleDateString(), by: 'Admin' },
      parcelConstraints: {
        minWidth: 400,
        maxWidth: 1000,
        minLength: 500,
        maxLength: 3000,
        minWeight: 5,
        maxWeight: 1000,
        minSpeed: 0.1,
        maxSpeed: 2.5,
        multiLevel: false,
        biDirectional: false
      }
    }
  );

  const [translationProgress, setTranslationProgress] = useState(0);

  // Sync Asset Code with Name if empty (logic for "auto-generated")
  useEffect(() => {
    if (!asset && !formData.id) {
      const code = `AST-${Math.floor(1000 + Math.random() * 9000)}`;
      setFormData(prev => ({ ...prev, id: code }));
    }
  }, [asset, formData.id]);

  const handleNext = () => {
    if (currentStep < 6) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSave = (status: AssetStatus) => {
    onSave({ ...formData, status });
  };

  return (
    <div className="max-w-5xl mx-auto pb-32">
      {/* Wizard Header */}
      <div className="mb-10">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onCancel} className="p-2 hover:bg-brand-100 rounded-xl text-brand-600 transition-all">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-brand-900 tracking-tight">
              {asset ? 'Modify Engineering Asset' : 'Register New Asset Master'}
            </h2>
            <p className="text-brand-500 text-sm">Industrial Conveyor System Configuration Wizard</p>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="relative">
          <div className="absolute top-4 left-0 right-0 h-1 bg-brand-100 rounded-full z-0" />
          <div 
            className="absolute top-4 left-0 h-1 bg-brand-900 rounded-full z-0 transition-all duration-500" 
            style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
          />
          <div className="flex justify-between relative z-10">
            {STEPS.map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                <button
                  onClick={() => step.id < currentStep && setCurrentStep(step.id)}
                  disabled={step.id > currentStep}
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-mono font-bold text-sm border-2 transition-all duration-300 ${
                    currentStep === step.id
                      ? 'bg-white border-brand-900 text-brand-900 shadow-md scale-110'
                      : currentStep > step.id
                      ? 'bg-brand-900 border-brand-900 text-white'
                      : 'bg-white border-brand-200 text-brand-300'
                  }`}
                >
                  {currentStep > step.id ? <CheckCircle2 size={18} /> : step.id}
                </button>
                <span className={`text-[10px] mt-2 font-bold uppercase tracking-wider text-center max-w-[80px] transition-colors ${
                  currentStep === step.id ? 'text-brand-900' : 'text-brand-400'
                }`}>
                  {step.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step Content Rendering */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl border border-brand-200 shadow-soft p-8"
        >
          {currentStep === 1 && (
            <Step1BasicAndCAD 
              formData={formData} 
              setFormData={setFormData} 
              isEdit={!!asset} 
              onProgress={setTranslationProgress} 
              progress={translationProgress} 
            />
          )}
          {currentStep === 2 && <Step2Parameters formData={formData} setFormData={setFormData} />}
          {currentStep === 3 && <Step3Variants formData={formData} setFormData={setFormData} />}
          {currentStep === 4 && <Step4Filters formData={formData} setFormData={setFormData} />}
          {currentStep === 5 && <Step5ConnectionRules formData={formData} setFormData={setFormData} isEdit={!!asset} />}
          {currentStep === 6 && <Step6ERPMapping formData={formData} setFormData={setFormData} />}
        </motion.div>
      </AnimatePresence>

      {/* Footer Navigation */}
      <div 
        className={`fixed bottom-0 right-0 bg-white/90 backdrop-blur-md border-t border-brand-200 p-6 z-40 shadow-[0_-8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 ease-in-out`}
        style={{ left: isSidebarCollapsed ? '80px' : '256px' }}
      >
        <div className="max-w-5xl mx-auto flex justify-between items-center px-4 md:px-8">
          <button onClick={onCancel} className="text-xs md:text-sm font-bold text-brand-500 hover:text-brand-900 transition-colors uppercase tracking-widest">
            Cancel Registration
          </button>
          <div className="flex gap-4">
            {currentStep > 1 && (
              <button
                onClick={handlePrevious}
                className="px-6 py-2.5 border border-brand-200 rounded-xl font-bold text-brand-600 hover:bg-brand-50 transition-all flex items-center gap-2"
              >
                <ArrowLeft size={18} />
                Previous
              </button>
            )}
            {currentStep < 6 ? (
              <button
                onClick={handleNext}
                className="px-8 py-2.5 bg-brand-900 text-white rounded-xl font-bold hover:bg-brand-800 transition-all flex items-center gap-2 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next Step
                <ArrowRight size={18} />
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  onClick={() => handleSave('Draft')}
                  className="px-6 py-2.5 border-2 border-brand-900/10 text-brand-900 rounded-xl font-bold hover:bg-brand-50 transition-all flex items-center gap-2"
                >
                  Save as Draft
                </button>
                <button
                  onClick={() => handleSave('Active')}
                  className="px-8 py-2.5 bg-brand-900 text-white rounded-xl font-bold hover:bg-brand-800 transition-all flex items-center gap-2 shadow-md"
                >
                  Save and Activate
                  <CheckCircle2 size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Steps Components ---

function Step1BasicAndCAD({ formData, setFormData, isEdit }: any) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isUploadingCAD, setIsUploadingCAD] = useState(false);
  const [isUploadingSVG, setIsUploadingSVG] = useState(false);

  const startCADUpload = () => {
    setIsUploadingCAD(true);
    setTimeout(() => {
      setFormData((prev: any) => ({
        ...prev,
        cadFile: { name: 'ZPC_ROLLER_UNIT_V4.ipt', status: 'Ready' }
      }));
      setIsUploadingCAD(false);
    }, 800);
  };

  const startSVGUpload = () => {
    setIsUploadingSVG(true);
    setTimeout(() => {
      setFormData((prev: any) => ({
        ...prev,
        svgFile: { name: 'ZPC_ROLLER_PREVIEW.svg', status: 'Ready' }
      }));
      setIsUploadingSVG(false);
    }, 600);
  };

  return (
    <div className="space-y-12">
      <div className="space-y-8">
        <div className="flex items-center gap-3 border-b border-brand-100 pb-4">
          <div className="p-2 bg-brand-50 text-brand-900 rounded-lg">
            <FileText size={20} />
          </div>
          <div>
            <h3 className="text-lg font-bold">Basic Detail</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-brand-500 uppercase tracking-wider">Asset Display Name</label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. ZPC Standard Straight"
                className="w-full px-4 py-3 bg-brand-50 border border-brand-200 rounded-xl focus:border-brand-900 transition-all font-semibold outline-hidden"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-brand-500 uppercase tracking-wider">Asset Code (Internal)</label>
              <input
                type="text"
                disabled
                value={formData.id || ''}
                className="w-full px-4 py-3 bg-brand-100 border border-brand-200 rounded-xl font-mono font-bold text-brand-400 outline-hidden cursor-not-allowed"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5 relative">
              <label className="text-xs font-bold text-brand-500 uppercase tracking-wider">Engineering Category</label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-brand-50 border border-brand-200 rounded-xl focus:border-brand-900 transition-all font-semibold outline-hidden text-left"
                >
                  <span>{formData.category || 'Straight'}</span>
                  <ChevronDown size={18} className={`text-brand-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)} />
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-brand-200 rounded-xl shadow-xl z-20 overflow-hidden py-1">
                      {(['Straight', 'Curve', 'OTU', 'Connector', 'Custom'] as AssetCategory[]).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setFormData({ ...formData, category: cat });
                            setIsDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2 text-left text-sm font-semibold text-brand-700 hover:bg-brand-100 hover:text-brand-900 transition-colors"
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
            
            {isEdit && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-500 uppercase tracking-wider">Operational Status</label>
                <div className="flex gap-4 p-1.5 bg-brand-50 rounded-xl border border-brand-200">
                  <button 
                    onClick={() => setFormData({...formData, status: 'Inactive'})}
                    className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${formData.status === 'Inactive' ? 'bg-white shadow-sm text-brand-900 border border-brand-200' : 'text-brand-400'}`}
                  >Inactive</button>
                  <button 
                    onClick={() => setFormData({...formData, status: 'Active'})}
                    className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${formData.status === 'Active' ? 'bg-brand-900 text-white shadow-md' : 'text-brand-400'}`}
                  >Active</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8 border-t border-brand-100">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brand-50 text-brand-900 rounded-lg">
              <Database size={20} />
            </div>
            <h3 className="text-lg font-bold">CAD Source (.ipt)</h3>
          </div>

          {!formData.cadFile && !isUploadingCAD ? (
            <div 
              onClick={startCADUpload}
              className="group border-2 border-dashed border-brand-200 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-brand-900 hover:bg-brand-50/30 transition-all text-center"
            >
              <Upload size={24} className="text-brand-300 mb-3" />
              <p className="text-xs font-bold text-brand-900">Upload Inventor Part</p>
              <p className="text-[10px] text-brand-400 mt-1">Accepts only .ipt files</p>
            </div>
          ) : (
            <div className="bg-brand-50 rounded-2xl p-4 border border-brand-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-white rounded-lg border border-brand-100 flex items-center justify-center text-brand-900">
                   <FileText size={20} />
                 </div>
                 <p className="text-sm font-bold text-brand-900">{formData.cadFile?.name || 'Uploading...'}</p>
              </div>
              <button onClick={() => setFormData({...formData, cadFile: null})} className="p-2 text-brand-400 hover:text-red-500 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brand-50 text-brand-900 rounded-lg">
              <Layout size={20} />
            </div>
            <h3 className="text-lg font-bold">SVG Preview</h3>
          </div>

          {!formData.svgFile && !isUploadingSVG ? (
            <div 
              onClick={startSVGUpload}
              className="group border-2 border-dashed border-brand-200 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-brand-900 hover:bg-brand-50/30 transition-all text-center"
            >
              <Upload size={24} className="text-brand-300 mb-3" />
              <p className="text-xs font-bold text-brand-900">Upload SVG Layout</p>
              <p className="text-[10px] text-brand-400 mt-1">Vector representation for 2D engine</p>
            </div>
          ) : (
            <div className="bg-brand-50 rounded-2xl p-4 border border-brand-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-white rounded-lg border border-brand-100 flex items-center justify-center text-brand-900">
                   <Activity size={20} />
                 </div>
                 <p className="text-sm font-bold text-brand-900">{formData.svgFile?.name || 'Uploading...'}</p>
              </div>
              <button onClick={() => setFormData({...formData, svgFile: null})} className="p-2 text-brand-400 hover:text-red-500 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Step2Parameters({ formData, setFormData }: any) {
  const [extracted, setExtracted] = useState(false);
  const [expanding, setExpanding] = useState<'user' | 'internal' | null>('user');
  const [isRuleDropdownOpen, setIsRuleDropdownOpen] = useState(false);

  const ILOGIC_RULES = [
    { id: 'iStraightConfig', label: 'iStraight Config', description: 'Standard straight logic' },
    { id: 'SaveAsConfig', label: 'Save As Config', description: 'Variant cloning logic' },
    { id: 'PriceCalc', label: 'Price Calculator', description: 'Real-time ERP costing' }
  ];

  const handleExtract = () => {
    setExtracted(true);
    setFormData({
      ...formData,
      parameters: {
        user: [
          { name: 'ConveyorWidth', displayLabel: 'Width', dataType: 'Number', showToSalesperson: true, validValues: ['400', '600', '800'], defaultValue: 600, order: 1 },
          { name: 'ModuleLength', displayLabel: 'Length', dataType: 'Number', showToSalesperson: true, validValues: [], defaultValue: 1200, order: 2 },
          { name: 'RollerType', displayLabel: 'Roller Material', dataType: 'String', showToSalesperson: true, validValues: ['Steel', 'Plastic'], defaultValue: 'Steel', order: 3 }
        ],
        internal: Array(10).fill(null).map((_, i) => ({ name: `Internal_Param_${i}`, displayLabel: '', dataType: 'Internal', showToSalesperson: false, validValues: [], defaultValue: 0, order: 0 })),
        iLogicRules: ['iStraightConfig']
      }
    });
  };

  const toggleRule = (ruleId: string) => {
    const currentRules = formData.parameters?.iLogicRules || [];
    const newRules = currentRules.includes(ruleId)
      ? currentRules.filter((r: string) => r !== ruleId)
      : [...currentRules, ruleId];
    setFormData({ ...formData, parameters: { ...formData.parameters, iLogicRules: newRules } });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 border-b border-brand-100 pb-4">
        <div className="p-2 bg-brand-50 text-brand-900 rounded-lg">
          <Zap size={20} />
        </div>
        <div>
          <h3 className="text-lg font-bold">Parameter Discovery</h3>
          <p className="text-xs text-brand-400 font-medium">Extracting logic from Inventor iProperties and Parameters.</p>
        </div>
      </div>

      {!extracted ? (
        <div className="py-20 text-center bg-brand-50/50 rounded-2xl border-2 border-dashed border-brand-100">
           <Zap size={40} className="mx-auto text-brand-200 mb-4" />
           <p className="text-brand-500 text-sm mb-6">File uploaded. Ready to parse logic blocks.</p>
           <button 
             onClick={handleExtract}
             className="px-8 py-3 bg-brand-900 text-white rounded-xl font-bold hover:shadow-lg transition-all"
           >Parse Parameters</button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="border border-brand-200 rounded-2xl overflow-hidden">
             <button 
               onClick={() => setExpanding(expanding === 'user' ? null : 'user')}
               className="w-full px-6 py-4 bg-brand-50 flex items-center justify-between border-b border-brand-100 transition-colors hover:bg-brand-100/50"
             >
                <span className="text-sm font-bold text-brand-900">User Parameters ({formData.parameters.user.length})</span>
                {expanding === 'user' ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
             </button>
             {expanding === 'user' && (
               <div className="p-4 space-y-2">
                  {formData.parameters.user.map((p: any) => (
                    <div key={p.name} className="flex items-center justify-between p-3 bg-white rounded-xl border border-brand-50 shadow-sm">
                      <span className="text-xs font-mono font-bold text-brand-700">{p.name}</span>
                      <span className="text-[10px] font-bold text-brand-400 italic">{p.dataType}</span>
                    </div>
                  ))}
               </div>
             )}
          </div>

          <div className="border border-brand-200 rounded-2xl overflow-hidden opacity-60">
             <button 
               onClick={() => setExpanding(expanding === 'internal' ? null : 'internal')}
               className="w-full px-6 py-4 bg-brand-50 flex items-center justify-between transition-colors hover:bg-brand-100/50"
             >
                <span className="text-sm font-bold text-brand-900">Internal Parameters ({formData.parameters.internal.length})</span>
                {expanding === 'internal' ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
             </button>
          </div>

          <div className="bg-brand-900 rounded-2xl p-6 text-white shadow-xl">
             <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-white/10 rounded-xl">
                        <Activity size={20} className="text-white" />
                    </div>
                    <div>
                       <p className="text-[10px] uppercase font-bold text-white/50 tracking-widest leading-none">iLogic Configuration Rules</p>
                       <p className="text-brand-100 text-[10px] mt-1 font-medium italic opacity-80">
                         Select the automation scripts that will run during variant generation.
                       </p>
                    </div>
                </div>
                <div className="relative">
                  <button 
                    onClick={() => setIsRuleDropdownOpen(!isRuleDropdownOpen)}
                    className="text-xs font-bold text-white bg-white/10 px-4 py-2 rounded-lg transition-all hover:bg-white/20 flex items-center gap-2 border border-white/10"
                  >
                    Manage Rules <ChevronDown size={14} className={isRuleDropdownOpen ? 'rotate-180' : ''} />
                  </button>
                  
                  {isRuleDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setIsRuleDropdownOpen(false)} />
                      <div className="absolute bottom-full right-0 mb-2 w-64 bg-white rounded-xl shadow-2xl z-20 overflow-hidden py-1 border border-brand-200">
                        {ILOGIC_RULES.map((rule) => (
                           <div 
                             key={rule.id}
                             onClick={() => toggleRule(rule.id)}
                             className="w-full px-4 py-3 text-left hover:bg-brand-50 transition-colors cursor-pointer group flex items-start gap-3"
                           >
                              <div className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center transition-all ${
                                (formData.parameters?.iLogicRules || []).includes(rule.id) ? 'bg-brand-900 border-brand-900' : 'border-brand-200'
                              }`}>
                                {(formData.parameters?.iLogicRules || []).includes(rule.id) && <CheckCircle2 size={10} className="text-white" />}
                              </div>
                              <div>
                                <p className="text-xs font-bold text-brand-900">{rule.label}</p>
                                <p className="text-[9px] text-brand-400 font-medium">{rule.description}</p>
                              </div>
                           </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
             </div>
             
             <div className="flex flex-wrap gap-2">
                {(formData.parameters?.iLogicRules || []).map((ruleId: string) => (
                   <span key={ruleId} className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold border border-white/10">
                     {ILOGIC_RULES.find(r => r.id === ruleId)?.label || ruleId}
                   </span>
                ))}
             </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Step3Variants({ formData, setFormData }: any) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 border-b border-brand-100 pb-4">
        <div className="p-2 bg-brand-50 text-brand-900 rounded-lg">
          <Layout size={20} />
        </div>
        <div>
          <h3 className="text-lg font-bold">Variant Orchestration</h3>
          <p className="text-xs text-brand-400 font-medium">Configure how extracted data is presented in the salesperson configurator.</p>
        </div>
      </div>

      <div className="overflow-x-auto -mx-8">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="bg-brand-50/50 border-y border-brand-100">
               <th className="px-8 py-3 text-[10px] font-bold text-brand-500 uppercase tracking-widest font-mono">Parameter</th>
               <th className="px-4 py-3 text-[10px] font-bold text-brand-500 uppercase tracking-widest font-mono">Display Label</th>
               <th className="px-4 py-3 text-[10px] font-bold text-brand-500 uppercase tracking-widest font-mono">Sales Vis.</th>
               <th className="px-4 py-3 text-[10px] font-bold text-brand-500 uppercase tracking-widest font-mono text-center">Valid Values</th>
               <th className="px-4 py-3 text-[10px] font-bold text-brand-500 uppercase tracking-widest font-mono">Default</th>
               <th className="px-8 py-3 text-[10px] font-bold text-brand-500 uppercase tracking-widest font-mono text-right">Order</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-50">
            {formData.parameters?.user.map((p: any, idx: number) => (
              <tr key={p.name} className="hover:bg-brand-50/30 transition-colors">
                <td className="px-8 py-4">
                   <p className="text-xs font-mono font-bold text-brand-900">{p.name}</p>
                   <p className="text-[9px] text-brand-400 uppercase font-bold mt-0.5">{p.dataType}</p>
                </td>
                <td className="px-4 py-4">
                   <input 
                     type="text" 
                     value={p.displayLabel} 
                     onChange={(e) => {
                        const newUser = [...formData.parameters.user];
                        newUser[idx].displayLabel = e.target.value;
                        setFormData({...formData, parameters: {...formData.parameters, user: newUser}});
                     }}
                     className="w-full px-2 py-1.5 bg-brand-50 border border-brand-200 rounded-lg text-xs font-semibold focus:border-brand-900 outline-hidden"
                   />
                </td>
                <td className="px-4 py-4">
                    <button 
                      onClick={() => {
                        const newUser = [...formData.parameters.user];
                        newUser[idx].showToSalesperson = !newUser[idx].showToSalesperson;
                        setFormData({...formData, parameters: {...formData.parameters, user: newUser}});
                      }}
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${p.showToSalesperson ? 'bg-brand-900' : 'bg-brand-200'}`}
                    >
                        <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${p.showToSalesperson ? 'translate-x-4' : 'translate-x-0'}`} />
                    </button>
                </td>
                <td className="px-4 py-4 text-center">
                    <span className="text-[10px] font-mono bg-brand-100 text-brand-600 px-2 py-1 rounded-md border border-brand-200 cursor-pointer hover:bg-white transition-all whitespace-nowrap">
                       {p.validValues.length > 0 ? p.validValues.join(', ') : 'Free Input'}
                    </span>
                </td>
                <td className="px-4 py-4">
                    <input 
                      type="text"
                      defaultValue={p.defaultValue}
                      className="w-20 px-2 py-1.5 bg-brand-50 border border-brand-200 rounded-lg text-xs font-mono font-bold focus:border-brand-900 outline-hidden"
                    />
                </td>
                <td className="px-8 py-4 text-right">
                    <input 
                      type="number"
                      defaultValue={p.order}
                      className="w-12 px-2 py-1.5 bg-brand-50 border border-brand-200 rounded-lg text-[10px] font-mono font-bold text-right focus:border-brand-900 outline-hidden"
                    />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Step4Filters({ formData, setFormData }: any) {
  const fields = [
    { id: 'minWidth', label: 'Min Width (mm)', group: 'Parcel Dimensions' },
    { id: 'maxWidth', label: 'Max Width (mm)', group: 'Parcel Dimensions' },
    { id: 'minLength', label: 'Min Length (mm)', group: 'Parcel Dimensions' },
    { id: 'maxLength', label: 'Max Length (mm)', group: 'Parcel Dimensions' },
    { id: 'minWeight', label: 'Min Weight (kg)', group: 'Logistics Limits' },
    { id: 'maxWeight', label: 'Max Weight (kg)', group: 'Logistics Limits' },
    { id: 'minSpeed', label: 'Min Speed (m/s)', group: 'Performance' },
    { id: 'maxSpeed', label: 'Max Speed (m/s)', group: 'Performance' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 border-b border-brand-100 pb-4">
        <div className="p-2 bg-brand-50 text-brand-900 rounded-lg">
          <Filter size={20} />
        </div>
        <div>
          <h3 className="text-lg font-bold">Parcel Constraints</h3>
          <p className="text-xs text-brand-400 font-medium">Define dimensional and performance boundaries for parcel handling.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
        {fields.map((f) => (
          <div key={f.id} className="space-y-1.5">
            <label className="text-[10px] font-bold text-brand-500 uppercase tracking-widest">{f.label}</label>
            <input 
              type="number"
              step="0.01"
              value={formData.parcelConstraints?.[f.id] || ''}
              onChange={(e) => setFormData({
                ...formData,
                parcelConstraints: { ...formData.parcelConstraints, [f.id]: parseFloat(e.target.value) || 0 }
              })}
              className="w-full px-4 py-3 bg-brand-50 border border-brand-200 rounded-xl font-mono font-bold text-brand-900 focus:border-brand-900 outline-hidden"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function Step5ConnectionRules({ formData, setFormData, isEdit }: any) {
  const [rules, setRules] = useState<any[]>(formData.connectionRules?.rules || []);

  const addRule = () => {
    const newRule = {
      id: Math.random().toString(36).substr(2, 9),
      targetAssetId: '',
      allowedSides: [],
      constraints: [],
      status: 'Active',
      isFresh: true
    };
    const updatedRules = [...rules, newRule];
    setRules(updatedRules);
    setFormData({
      ...formData,
      connectionRules: {
        ...formData.connectionRules,
        defined: updatedRules.length > 0,
        count: updatedRules.length,
        rules: updatedRules
      }
    });
  };

  const removeRule = (id: string) => {
    const updatedRules = rules.filter(r => r.id !== id);
    setRules(updatedRules);
    setFormData({
      ...formData,
      connectionRules: {
        ...formData.connectionRules,
        defined: updatedRules.length > 0,
        count: updatedRules.length,
        rules: updatedRules
      }
    });
  };

  const updateRule = (id: string, field: string, value: any) => {
    const updatedRules = rules.map(r => {
      if (r.id === id) {
        const updated = { ...r, [field]: value };
        // If they touched status or target asset, it's no longer "fresh" if we want to show status now?
        // Actually, user said "When I add a rule, dont show... only during edit user can change it".
        return updated;
      }
      return r;
    });
    setRules(updatedRules);
    setFormData({
      ...formData,
      connectionRules: {
        ...formData.connectionRules,
        rules: updatedRules
      }
    });
  };

  const toggleConstraint = (id: string, constraintId: string) => {
    const rule = rules.find(r => r.id === id);
    if (!rule) return;
    const constraints = rule.constraints.includes(constraintId)
      ? rule.constraints.filter((c: string) => c !== constraintId)
      : [...rule.constraints, constraintId];
    updateRule(id, 'constraints', constraints);
  };

  const toggleSide = (id: string, side: string) => {
    const rule = rules.find(r => r.id === id);
    if (!rule) return;
    const sides = rule.allowedSides.includes(side)
      ? rule.allowedSides.filter((s: string) => s !== side)
      : [...rule.allowedSides, side];
    updateRule(id, 'allowedSides', sides);
  };

  const CONSTRAINT_OPTIONS = [
    { id: 'cw_match', label: 'Source CW must be equal with Target CW' },
    { id: 'roller_match', label: 'Target Roller type must be same as Source' },
    { id: 'pitch_match', label: 'Source Pitch must be compatible with Target Pitch' },
    { id: 'drive_match', label: 'Drive side (Left/Right) must remain consistent' }
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-brand-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-brand-50 text-brand-900 rounded-lg">
            <Database size={20} />
          </div>
          <div>
            <h3 className="text-lg font-bold">Standard Connection rules</h3>
            <p className="text-xs text-brand-400 font-medium">Define which assets can interface with this unit.</p>
          </div>
        </div>
        <button 
          onClick={addRule}
          className="px-4 py-2 bg-brand-900 text-white rounded-xl text-xs font-bold hover:bg-brand-800 transition-all flex items-center gap-2"
        >
          <PlusCircle size={14} />
          Add Rules
        </button>
      </div>

      {rules.length === 0 ? (
        <div className="py-12 text-center bg-brand-50/50 rounded-2xl border-2 border-dashed border-brand-100">
           <Database size={32} className="mx-auto text-brand-200 mb-2" />
           <p className="text-brand-400 text-xs font-medium">No connection rules defined yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {rules.map((rule) => (
            <div key={rule.id} className="p-6 bg-white rounded-2xl border border-brand-200 shadow-sm space-y-6 relative group">
              <button 
                onClick={() => removeRule(rule.id)}
                className="absolute top-4 right-4 p-2 text-brand-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
              >
                <Trash2 size={16} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-brand-500 uppercase tracking-widest">Target Asset</label>
                  <select 
                    value={rule.targetAssetId}
                    onChange={(e) => updateRule(rule.id, 'targetAssetId', e.target.value)}
                    className="w-full px-4 py-2.5 bg-brand-50 border border-brand-200 rounded-xl text-xs font-bold outline-hidden"
                  >
                    <option value="">Select Target...</option>
                    <option value="AST-001">Universal Straight</option>
                    <option value="AST-002">Precision Curve</option>
                    <option value="AST-003">OTU Transfer</option>
                  </select>
                </div>

                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-[10px] font-bold text-brand-500 uppercase tracking-widest">Allowed Sides</label>
                  <div className="flex gap-2 text-brand-900">
                    {['Left', 'Right', 'Up', 'Down'].map((side) => (
                      <button
                        key={side}
                        onClick={() => toggleSide(rule.id, side)}
                        className={`px-4 py-2 rounded-lg text-[10px] font-bold transition-all border ${
                          rule.allowedSides.includes(side)
                            ? 'bg-brand-900 border-brand-900 text-white shadow-md'
                            : 'bg-brand-50 border-brand-200 text-brand-400 hover:bg-brand-100'
                        }`}
                      >
                        {side}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold text-brand-500 uppercase tracking-widest">Variant Compatibility Constraints</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {CONSTRAINT_OPTIONS.map((opt) => (
                    <label 
                      key={opt.id} 
                      className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                        rule.constraints.includes(opt.id)
                          ? 'bg-brand-900 border-brand-900 text-white shadow-md scale-[1.01]'
                          : 'bg-brand-50 border-brand-200 text-brand-600 hover:bg-brand-100'
                      }`}
                    >
                      <input 
                        type="checkbox"
                        className="hidden"
                        checked={rule.constraints.includes(opt.id)}
                        onChange={() => toggleConstraint(rule.id, opt.id)}
                      />
                      <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                        rule.constraints.includes(opt.id) ? 'bg-brand-400 border-brand-400' : 'bg-white border-brand-300'
                      }`}>
                        {rule.constraints.includes(opt.id) && <CheckCircle2 size={12} className="text-white" />}
                      </div>
                      <span className="text-[11px] font-bold">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Status toggle - only if isEdit and NOT a freshly added rule */}
              {isEdit && !rule.isFresh && (
                <div className="flex items-center justify-between pt-4 border-t border-brand-50">
                  <div className="flex items-center gap-4">
                    <p className="text-[10px] font-bold text-brand-400 uppercase tracking-widest">Status</p>
                    <div className="flex p-0.5 bg-brand-50 rounded-lg border border-brand-200">
                      <button 
                        onClick={() => updateRule(rule.id, 'status', 'Inactive')}
                        className={`px-3 py-1 rounded-md text-[9px] font-bold uppercase transition-all ${rule.status === 'Inactive' ? 'bg-white shadow-sm text-brand-900' : 'text-brand-400'}`}
                      >Inactive</button>
                      <button 
                        onClick={() => updateRule(rule.id, 'status', 'Active')}
                        className={`px-3 py-1 rounded-md text-[9px] font-bold uppercase transition-all ${rule.status === 'Active' ? 'bg-brand-900 text-white shadow-sm' : 'text-brand-400'}`}
                      >Active</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Step6ERPMapping({ formData, setFormData }: any) {
  const [pattern, setPattern] = useState('ZPC-STRAIGHT-CW{cw}-{rollertype}-P{pitch}');
  const [testResult, setTestResult] = useState<string | null>(null);

  const testMapping = () => {
     setTestResult('ZPC-STRAIGHT-CW600-STEEL-P100');
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 border-b border-brand-100 pb-4">
        <div className="p-2 bg-brand-50 text-brand-900 rounded-lg">
          <ShoppingCart size={20} />
        </div>
        <div>
          <h3 className="text-lg font-bold">ERP Mapping</h3>
          <p className="text-xs text-brand-400 font-medium">Link configuration logic to Odoo Product Master records.</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-brand-500 uppercase tracking-widest">Product Code Pattern Parser</label>
          <div className="relative group">
            <input 
              type="text"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="e.g. ZPC-STRAIGHT-CW{cw}-{rollertype}-P{pitch}"
              className="w-full px-4 py-4 bg-brand-50 border border-brand-200 rounded-xl font-mono text-xs font-bold text-brand-900 focus:border-brand-900 outline-hidden pr-32 transition-all shadow-sm group-hover:shadow"
            />
            <button 
              onClick={testMapping}
              className="absolute right-2 top-2 bottom-2 px-4 bg-brand-900 text-white rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-brand-800 transition-all active:scale-95"
            >
              Test Parser
            </button>
          </div>
          <p className="text-[10px] text-brand-400 leading-relaxed font-medium">
             Use <span className="text-brand-700 font-bold">{"{variable}"}</span> to refer to variant parameters. These will be mapped to Odoo internal product references.
          </p>
        </div>

        {testResult && (
          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={16} className="text-emerald-500" />
              <div>
                <p className="text-[10px] uppercase font-bold text-emerald-700 leading-none">Simulation Success</p>
                <p className="text-xs font-mono font-bold mt-1 text-emerald-900">{testResult}</p>
              </div>
            </div>
            <span className="px-2 py-1 bg-white text-emerald-600 border border-emerald-200 rounded text-[9px] font-bold uppercase tracking-widest shadow-sm">Verified in Odoo</span>
          </div>
        )}
      </div>
    </div>
  );
}

