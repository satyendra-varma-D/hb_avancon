import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Box, Maximize2, RotateCw, Trash2, Copy, PlusCircle, 
  Settings2, Package as Cube, Zap, AlertCircle, CheckCircle2, 
  BoxSelect, Move, ChevronRight, Info, Save, Layers, FileText,
  GripVertical
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { ConveyorModule, ModuleVariant } from '../types';

const MODULE_LIBRARY = [
  { 
    id: 'zpc-straight', 
    name: 'ZPC Straight', 
    icon: (
      <svg width="40" height="24" viewBox="0 0 160 96" fill="none" className="w-10 h-6">
        <rect x="2" y="2" width="156" height="92" rx="8" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="4" />
        <path d="M20 5V91M40 5V91M60 5V91M80 5V91M100 5V91M120 5V91M140 5V91" stroke="currentColor" strokeWidth="2" strokeOpacity="0.3" />
        <rect x="2" y="5" width="156" height="8" fill="currentColor" fillOpacity="0.1" />
        <rect x="2" y="83" width="156" height="8" fill="currentColor" fillOpacity="0.1" />
      </svg>
    )
  },
  { 
    id: 'zpc-curve', 
    name: 'ZPC Curve', 
    icon: (
      <svg width="40" height="24" viewBox="0 0 160 96" fill="none" className="w-10 h-6">
        <rect x="2" y="2" width="156" height="92" rx="8" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="4" />
        <path d="M0 48C60 48 112 0 160 0" stroke="currentColor" strokeWidth="12" strokeOpacity="0.1" fill="none" />
        <path d="M20 20C60 20 80 40 80 76" stroke="currentColor" strokeWidth="2" strokeOpacity="0.3" />
        <path d="M40 20C70 20 90 40 90 76" stroke="currentColor" strokeWidth="2" strokeOpacity="0.2" />
        <path d="M60 20C80 20 100 40 100 76" stroke="currentColor" strokeWidth="2" strokeOpacity="0.1" />
      </svg>
    )
  },
  { 
    id: 'otu', 
    name: 'Transfer', 
    icon: (
      <svg width="40" height="24" viewBox="0 0 160 96" fill="none" className="w-10 h-6">
        <rect x="2" y="2" width="156" height="92" rx="8" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="4" />
        <circle cx="48" cy="48" r="12" stroke="currentColor" strokeWidth="2" strokeOpacity="0.3" />
        <circle cx="80" cy="48" r="12" stroke="currentColor" strokeWidth="2" strokeOpacity="0.3" />
        <circle cx="112" cy="48" r="12" stroke="currentColor" strokeWidth="2" strokeOpacity="0.3" />
        <path d="M20 20L140 20M20 76L140 76" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" />
      </svg>
    )
  },
  { 
    id: 'npc', 
    name: 'ZPC Incline', 
    icon: (
      <svg width="40" height="24" viewBox="0 0 160 96" fill="none" className="w-10 h-6">
        <rect x="2" y="2" width="156" height="92" rx="8" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="4" />
        <path d="M10 80L150 16" stroke="currentColor" strokeWidth="8" strokeOpacity="0.1" />
        <path d="M20 5V91M50 5V91M80 5V91M110 5V91M140 5V91" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" />
      </svg>
    )
  },
];

export default function LayoutBuilder() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [modules, setModules] = useState<(ConveyorModule & { validationError?: string })[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [show3D, setShow3D] = useState(false);
  const [isRendering3D, setIsRendering3D] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  const selectedModule = modules.find(m => m.id === selectedId);

    // Layout Validation & Suggestions Logic
    useEffect(() => {
      const newSuggestions: string[] = [];
      const MOD_WIDTH = 160;
      const MOD_HEIGHT = 96;
  
      const validatedModules = modules.map(m => {
        let error = undefined;
  
        // Rule: ZPC Incline length constraint (Immediate warning)
        if (m.type === 'ZPC Incline' && (m.variant.standardLength || 0) > 3000) {
          error = "Incline length exceeds 3000mm";
        }
  
        return { ...m, validationError: error };
      });
  
      const hasStatusChanged = validatedModules.some((m, idx) => m.validationError !== modules[idx]?.validationError);
      if (hasStatusChanged) {
        setModules(validatedModules);
      }
  
      // Generate Warnings (Removed Suggestions as requested)
      if (modules.length > 0) {
        const disconnectedCount = modules.filter(m => {
          if (modules.length <= 1) return false;
          return !modules.some(other => {
            if (other.id === m.id) return false;
            const dx = Math.abs(m.position.x - other.position.x);
            const dy = Math.abs(m.position.y - other.position.y);
            // Snap connectivity check
            const isHorizontal = Math.abs(dy) < 2 && Math.abs(Math.abs(dx) - MOD_WIDTH) < 2;
            const isVertical = Math.abs(dx) < 2 && Math.abs(Math.abs(dy) - MOD_HEIGHT) < 2;
            return isHorizontal || isVertical;
          });
        }).length;
  
        if (disconnectedCount > 0) {
          newSuggestions.push(`Warning: ${disconnectedCount} module(s) are not connected. Align connector dots to build system.`);
        }
  
        const lengthIssue = validatedModules.find(m => m.validationError);
        if (lengthIssue) {
          newSuggestions.push(`Warning: ${lengthIssue.validationError}`);
        }
      }
  
      setSuggestions(newSuggestions);
    }, [modules.length, JSON.stringify(modules.map(m => ({ x: m.position.x, y: m.position.y })))]);

  const addModule = (type: any, pos?: { x: number, y: number }) => {
    let initialPos = pos || { x: 100 + modules.length * 50, y: 100 + modules.length * 50 };
    
    // Simple overlap check for initial drop
    const MOD_WIDTH = 160;
    const MOD_HEIGHT = 96;
    
    let collision = true;
    let attempts = 0;
    while (collision && attempts < 10) {
      collision = modules.some(m => (
        initialPos.x < m.position.x + MOD_WIDTH - 10 &&
        initialPos.x + MOD_WIDTH > m.position.x + 10 &&
        initialPos.y < m.position.y + MOD_HEIGHT - 10 &&
        initialPos.y + MOD_HEIGHT > m.position.y + 10
      ));
      if (collision) {
        initialPos = { x: initialPos.x + 20, y: initialPos.y + 20 };
      }
      attempts++;
    }

    const newModule: ConveyorModule = {
      id: `m-${Math.random().toString(36).substr(2, 5)}`,
      type: type.name,
      position: initialPos,
      rotation: 0,
      variant: {},
      state: 'pending'
    };
    setModules([...modules, newModule]);
    setSelectedId(newModule.id);
  };

  const handleDragStart = (e: React.DragEvent, lib: any) => {
    e.dataTransfer.setData('moduleType', JSON.stringify(lib));
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - 80; // Offset by half width
    const y = e.clientY - rect.top - 48;  // Offset by half height
    
    const moduleTypeData = e.dataTransfer.getData('moduleType');
    if (moduleTypeData) {
      const lib = JSON.parse(moduleTypeData);
      addModule(lib, { x, y });
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDragEnd = (id: string, info: any) => {
    const SNAP_THRESHOLD = 40; 
    const MOD_WIDTH = 160;
    const MOD_HEIGHT = 96;

    setModules(prev => {
      const movingModule = prev.find(m => m.id === id);
      if (!movingModule) return prev;

      let newX = movingModule.position.x + info.offset.x;
      let newY = movingModule.position.y + info.offset.y;

      let bestSnap = null;
      let minSnapDist = Infinity;

      for (const other of prev) {
        if (other.id === id) continue;
        const snappingCandidates = [
          { x: other.position.x + MOD_WIDTH, y: other.position.y },
          { x: other.position.x - MOD_WIDTH, y: other.position.y },
          { x: other.position.x, y: other.position.y + MOD_HEIGHT },
          { x: other.position.x, y: other.position.y - MOD_HEIGHT },
        ];
        for (const cand of snappingCandidates) {
          const dist = Math.sqrt(Math.pow(newX - cand.x, 2) + Math.pow(newY - cand.y, 2));
          if (dist < SNAP_THRESHOLD && dist < minSnapDist) {
            minSnapDist = dist;
            bestSnap = cand;
          }
        }
      }

      if (bestSnap) {
        newX = bestSnap.x;
        newY = bestSnap.y;
      }

      return prev.map(m => {
        if (m.id === id) {
          return {
            ...m,
            position: { x: newX, y: newY },
            state: m.state === 'ready' || m.state === 'invalid' ? 'configured' : m.state,
            validationError: undefined
          };
        }
        return m;
      });
    });
  };

  const handleApply = () => {
    if (!selectedId) return;
    setIsApplying(true);
    setTimeout(() => {
      setIsApplying(false);
      setModules(prev => prev.map(m => 
        m.id === selectedId ? { ...m, state: 'configured' } : m
      ));
    }, 1000);
  };

  const handleRenderAll = () => {
    const configuredModules = modules.filter(m => m.state === 'configured' || m.state === 'invalid');
    if (configuredModules.length === 0) return;

    setModules(prev => prev.map(m => 
      (m.state === 'configured' || m.state === 'invalid') ? { ...m, state: 'rendering', validationError: undefined } : m
    ));

    setTimeout(() => {
      setModules(prev => prev.map(m => {
        if (m.state !== 'rendering') return m;
        
        // Transfer module error rule
        if (m.type === 'Transfer') {
          return { ...m, state: 'invalid', validationError: "Error Detected" };
        }

        // Connectivity check again but for final state
        const isConnected = prev.some(other => {
          if (other.id === m.id) return false;
          const dx = Math.abs(m.position.x - other.position.x);
          const dy = Math.abs(m.position.y - other.position.y);
          return (Math.abs(dy) < 2 && Math.abs(Math.abs(dx) - 160) < 2) || (Math.abs(dx) < 2 && Math.abs(Math.abs(dy) - 96) < 2);
        });

        if (!isConnected && prev.length > 1) {
          return { ...m, state: 'invalid', validationError: "Connection failed" };
        }
        
        return { ...m, state: 'ready' };
      }));
    }, 2000);
  };

  useEffect(() => {
    if (show3D) {
      setIsRendering3D(true);
      const timer = setTimeout(() => {
        setIsRendering3D(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [show3D]);

  return (
    <div className="flex flex-col h-full bg-white relative overflow-hidden">
      <div className="flex flex-1 min-h-0 bg-brand-100 relative overflow-hidden">
        {/* Module Library Sidebar - Higher z-index to be on top of canvas */}
        <aside className="w-64 bg-white border-r border-brand-200 flex flex-col z-30 shadow-xl relative">
          <div className="p-4 border-b border-brand-200 bg-brand-50/50 flex items-center h-16 shrink-0">
            <h2 className="text-xs font-bold text-brand-900 uppercase tracking-widest">Module Library</h2>
          </div>
          <div className="flex-1 p-4 space-y-3 overflow-y-auto modern-scroll bg-white">
            {MODULE_LIBRARY.map(lib => (
              <div
                key={lib.id}
                draggable
                onDragStart={(e) => handleDragStart(e, lib)}
                onClick={() => addModule(lib)}
                className="w-full flex items-center gap-3 p-3 rounded-xl border border-brand-100 hover:border-brand-300 hover:bg-brand-50 transition-all text-sm font-medium text-brand-600 active:scale-95 group cursor-grab active:cursor-grabbing bg-white shadow-sm"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center text-brand-400 group-hover:text-brand-900 border border-brand-100 group-hover:bg-white shadow-sm">
                  {lib.icon}
                </div>
                <span className="flex-1 text-left">{lib.name}</span>
                <div className="p-1.5 transition-colors group-hover:bg-brand-100 rounded-lg">
                  <GripVertical size={14} className="text-brand-300 group-hover:text-brand-900" />
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Canvas Area */}
        <div className="flex-1 min-w-0 flex flex-col z-10 relative">
          <div className="flex-1 relative overflow-hidden">
            {/* Canvas Toolbar Wrapper */}
            <div className="absolute top-4 inset-x-0 flex justify-center z-40 pointer-events-none">
              <div className="flex items-center gap-4 pointer-events-auto">
                <div className="bg-white/90 backdrop-blur-md p-1.5 rounded-2xl border border-brand-200 shadow-xl flex items-center gap-1">
                  <button 
                    onClick={() => setShow3D(false)}
                    className={cn(
                      "flex items-center gap-2 px-6 py-2 rounded-xl text-[11px] font-bold tracking-[0.1em] transition-all uppercase",
                      !show3D ? "bg-brand-900 text-white shadow-md" : "text-brand-500 hover:bg-brand-50"
                    )}
                  >
                    2D VIEW
                  </button>
                  <button 
                    onClick={() => setShow3D(true)}
                    className={cn(
                      "flex items-center gap-2 px-6 py-2 rounded-xl text-[11px] font-bold tracking-[0.1em] transition-all uppercase",
                      show3D ? "bg-brand-900 text-white shadow-md" : "text-brand-500 hover:bg-brand-50"
                    )}
                  >
                    <Cube size={14} />
                    3D VIEW
                  </button>
                </div>
                
                {modules.some(m => m.state === 'configured') && (
                  <motion.button 
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    onClick={handleRenderAll}
                    className="bg-brand-900 text-white px-5 py-2.5 rounded-2xl border border-brand-800 shadow-2xl flex items-center gap-3 active:scale-95 transition-all group"
                  >
                    <div className="flex flex-col items-start leading-none gap-0.5">
                      <span className="text-[10px] font-bold uppercase tracking-widest">Start Render</span>
                      <span className="text-[8px] font-medium uppercase tracking-widest opacity-60">({modules.filter(m => m.state === 'configured').length} Pending)</span>
                    </div>
                    <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                      <Zap size={12} className="text-white fill-white" />
                    </div>
                  </motion.button>
                )}
              </div>
            </div>

            {/* 2D Grid Canvas */}
            <div 
              ref={canvasRef}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onClick={() => setSelectedId(null)}
              className="w-full h-full bg-[radial-gradient(#d4d4d4_1px,transparent_1px)] [background-size:24px_24px] relative"
            >
              <AnimatePresence>
                {modules.map(module => (
                  <ModuleNode 
                    key={module.id} 
                    module={module} 
                    isSelected={selectedId === module.id}
                    onClick={() => setSelectedId(module.id)}
                    onDragEnd={(info) => handleDragEnd(module.id, info)}
                    setModules={setModules}
                    setSelectedId={setSelectedId}
                  />
                ))}
              </AnimatePresence>

              {modules.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center space-y-4 max-w-sm opacity-40">
                    <Box size={48} className="mx-auto text-brand-300" />
                    <div>
                      <p className="text-lg font-bold text-brand-600">Canvas is empty</p>
                      <p className="text-sm text-brand-400 uppercase tracking-widest">Drag a module from the library</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Suggestions Panel */}
              <div className="absolute bottom-6 inset-x-0 flex justify-center pointer-events-none">
                <AnimatePresence mode="wait">
                  {suggestions.length > 0 && (
                    <motion.div 
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 20, opacity: 0 }}
                      className="pointer-events-auto bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl border border-brand-200 shadow-xl flex items-center gap-4 max-w-lg mx-auto"
                    >
                      <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center shrink-0">
                        <Info size={14} className="text-brand-900" />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[10px] font-black text-brand-400 uppercase tracking-widest leading-none">Layout Assistant</p>
                        <p className="text-[11px] font-bold text-brand-900 line-clamp-1">{suggestions[0]}</p>
                      </div>
                      {suggestions.length > 1 && (
                        <div className="pl-4 border-l border-brand-100">
                          <span className="text-[10px] font-bold text-brand-400">+{suggestions.length - 1} more</span>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Async 3D Overlay */}
            <AnimatePresence>
              {show3D && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-brand-100 z-30 flex flex-col"
                >
                  {isRendering3D ? (
                    <div className="flex-1 flex items-center justify-center relative">
                       <div className="absolute top-8 right-8 z-40">
                         <button 
                           onClick={() => setShow3D(false)} 
                           className="px-6 py-2.5 bg-brand-900 text-white rounded-xl text-[10px] font-bold hover:bg-brand-800 transition-all uppercase shadow-2xl active:scale-95"
                         >
                           Cancel Rendering
                         </button>
                       </div>
                       <div className="text-center space-y-6">
                          <div className="w-24 h-24 border-4 border-brand-200 border-t-brand-900 rounded-full animate-spin mx-auto"></div>
                          <div>
                            <p className="text-xl font-bold text-brand-900">Rendering 3D Model</p>
                            <p className="text-sm text-brand-500 uppercase tracking-widest mt-2 font-medium">Connecting to Autodesk APS / iLogic...</p>
                          </div>
                          <div className="max-w-[200px] mx-auto h-1 bg-brand-200 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: '100%' }}
                              transition={{ duration: 5, ease: "linear" }}
                              className="h-full bg-brand-900"
                            />
                          </div>
                       </div>
                    </div>
                  ) : (
                    <div className="flex-1 relative overflow-hidden bg-brand-50 flex items-center justify-center" style={{ perspective: '2000px' }}>
                       
                       <motion.div 
                         initial={{ rotateX: 60, rotateZ: -30, scale: 0.5, opacity: 0 }}
                         animate={{ rotateX: 45, rotateZ: -25, scale: 0.8, opacity: 1 }}
                         transition={{ duration: 1.2, ease: "easeOut" }}
                         className="relative w-[1200px] h-[800px] bg-white border border-brand-200 shadow-2xl rounded-3xl"
                         style={{ 
                           transformStyle: 'preserve-3d',
                           backgroundImage: 'radial-gradient(#d4d4d4 1px, transparent 1px)',
                           backgroundSize: '32px 32px'
                         }}
                       >
                         {modules.map(module => (
                           <motion.div 
                             key={module.id}
                             initial={{ translateZ: 0 }}
                             animate={{ translateZ: 40 }}
                             className="absolute bg-white border-2 border-brand-900 shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-xl flex flex-col items-center justify-center p-4"
                             style={{ 
                               left: module.position.x * 1.5, 
                               top: module.position.y * 1.5,
                               width: 240,
                               height: 144,
                               transformStyle: 'preserve-3d'
                             }}
                           >
                             <div className="absolute inset-x-0 -bottom-10 bg-brand-900/10 blur-xl h-8 rounded-full"></div>
                             <div className="text-center">
                               <p className="text-[10px] font-black text-brand-900 uppercase tracking-[0.2em]">{module.type}</p>
                               <div className="mt-3 flex gap-1 justify-center" id={`3d-rollers-${module.id}`}>
                                 {[1, 2, 3, 4, 5].map(i => (
                                   <div key={i} className="w-6 h-1 bg-brand-100 rounded-full"></div>
                                 ))}
                               </div>
                               <div className="mt-4 flex items-center gap-2 justify-center">
                                 <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                               </div>
                             </div>
                           </motion.div>
                         ))}
                       </motion.div>
                       
                    </div>
                  )}

                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side Variant Panel */}
        <aside className={cn(
          "w-80 bg-white border-l border-brand-200 flex flex-col z-30 shadow-2xl transition-transform duration-300 relative",
          !selectedId && "translate-x-full absolute right-0 top-0 bottom-0 pointer-events-none opacity-0"
        )}>
          <div className="p-4 border-b border-brand-200 bg-brand-50/50 flex items-center justify-between h-16 shrink-0">
            <div className="flex items-center gap-2">
              <Settings2 size={16} className="text-brand-900" />
              <h2 className="text-xs font-bold text-brand-900 uppercase tracking-widest">Configuration</h2>
            </div>
            {selectedModule && (
              <button 
                onClick={handleApply}
                disabled={isApplying}
                className={cn(
                  "px-4 py-2 rounded-xl font-bold text-[10px] tracking-widest transition-all uppercase flex items-center gap-2 shadow-sm",
                  isApplying 
                    ? "bg-brand-100 text-brand-400 cursor-not-allowed" 
                    : "bg-brand-900 text-white hover:bg-brand-800 active:scale-95"
                )}
              >
                {isApplying ? <RotateCw size={12} className="animate-spin" /> : <Zap size={12} />}
                {isApplying ? 'Applying' : 'Apply'}
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto modern-scroll p-6 space-y-8">
            {selectedModule ? (
              <>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[11px] font-bold text-brand-900 uppercase tracking-wider">Module Configuration</h3>
                    <button onClick={() => setSelectedId(null)} className="p-1 hover:bg-brand-100 rounded-lg text-brand-400 hover:text-brand-900 transition-colors text-[10px] font-bold uppercase tracking-tight px-2">Close</button>
                  </div>
                  <div className="p-4 bg-brand-50 rounded-2xl border border-brand-100">
                    <p className="text-xs text-brand-600 font-medium leading-relaxed">Configuring <span className="font-bold text-brand-900 uppercase">{selectedModule.type}</span></p>
                    <p className="text-[10px] text-brand-400 font-mono mt-0.5">{selectedModule.id}</p>
                  </div>
                </div>

                {/* Mechanical Specs */}
                <div className="space-y-5">
                  <div className="flex items-center gap-2">
                    <div className="h-px flex-1 bg-brand-100"></div>
                    <p className="text-[9px] font-black text-brand-400 uppercase tracking-[0.3em]">Mechanical Specs</p>
                    <div className="h-px flex-1 bg-brand-100"></div>
                  </div>
                  <SelectField label="Category" options={['ZPC', 'OTU', 'NPC', 'ZPC Curve']} />
                  <SelectField label="Conveyor Width" options={['435', '470', '525', '625', '675', '725', '825', '1025', '1225']} />
                  <SelectField label="Pre-Config" options={['Standard', 'Belt', 'Up', 'Down', 'For_Merger30', 'For_Merger45', 'Merger30', 'Merger45', 'Station_side_push', 'Skewer', 'Chute_w_brake', 'Gap_Driven']} />
                  <SelectField label="Pitch" options={['40', '55', '75', '110']} />
                  <div className="grid grid-cols-2 gap-4">
                    <SelectField label="Roller Type" options={['PA', 'TPU']} />
                    <SelectField label="Roller Options" options={['Multi', 'Spacer']} />
                  </div>
                </div>

                {/* Dimensions & Height */}
                <div className="space-y-5 pt-2">
                  <div className="flex items-center gap-2">
                    <div className="h-px flex-1 bg-brand-100"></div>
                    <p className="text-[9px] font-black text-brand-400 uppercase tracking-[0.3em]">Dimensions & Height</p>
                    <div className="h-px flex-1 bg-brand-100"></div>
                  </div>
                  <SelectField label="Zone Length" options={['330', '385', '440', '495', '550', '605', '660', '715', '770', '825', '880', '935', '990', '1045', '1100']} />
                  <SelectField label="Standard Length" options={['550', '1100', '1650', '2200', '2750']} />
                  
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <SelectField label="Bi-directional" options={['No', 'Yes']} />
                    <SelectField label="Multi_level" options={['No', 'Yes']} />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <InputField label="Height From" placeholder="700" />
                    <InputField label="Height To" placeholder="700" />
                  </div>
                  
                  <InputField label="Required Qty." type="number" placeholder="1" />
                </div>

                {/* Extra Options */}
                <div className="space-y-5 pt-2 pb-8">
                  <div className="flex items-center gap-2">
                    <div className="h-px flex-1 bg-brand-100"></div>
                    <p className="text-[9px] font-black text-brand-400 uppercase tracking-[0.3em]">Extra Options</p>
                    <div className="h-px flex-1 bg-brand-100"></div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-y-3 gap-x-2">
                    <CheckboxField label="High Profile" />
                    <CheckboxField label="New Motors" />
                    <CheckboxField label="Add ferrite" />
                    <CheckboxField label="Add Grounding" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <InputField label="Extra Cost 1" placeholder="0.00" />
                    <InputField label="Extra Cost 2" placeholder="0.00" />
                    <InputField label="Extra Cost 3" placeholder="0.00" />
                    <InputField label="Extra Cost 4" placeholder="0.00" />
                  </div>
                </div>
              </>
            ) : null}
          </div>
        </aside>
      </div>

      <footer className="h-20 bg-white border-t border-brand-200 px-8 flex items-center justify-between z-50 shrink-0 shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/quotations/new')}
            className="px-8 py-3 bg-white border-2 border-brand-200 rounded-xl font-bold text-[11px] tracking-widest text-brand-500 hover:text-brand-900 hover:border-brand-900 transition-all active:scale-95 uppercase"
          >
            Back
          </button>
          <button 
            onClick={() => navigate('/quotations')}
            className="px-8 py-3 bg-white border-2 border-brand-100 rounded-xl font-bold text-[11px] tracking-widest text-brand-400 hover:text-brand-900 hover:border-brand-900 transition-all active:scale-95 uppercase"
          >
            Save as Draft
          </button>
        </div>
        <button 
          onClick={() => navigate(`/quotations/${id}/bom`)}
          className="px-8 py-3 bg-brand-900 text-white rounded-xl font-bold text-[11px] tracking-widest hover:bg-brand-800 transition-all active:scale-95 uppercase flex items-center gap-3 shadow-[0_10px_20px_-5px_rgba(0,0,0,0.3)] group"
        >
          Generate BOM
          <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </footer>
    </div>
  );
}

function ModuleNode({ module, isSelected, onClick, onDragEnd, setModules, setSelectedId }: { module: ConveyorModule & { validationError?: string }; isSelected: boolean; onClick: () => void; onDragEnd: (info: any) => void; setModules: React.Dispatch<React.SetStateAction<any[]>>; setSelectedId: React.Dispatch<React.SetStateAction<string | null>>; key?: string }) {
  const [isDragging, setIsDragging] = useState(false);

  const renderSVG = () => {
    let color = isSelected ? '#171717' : '#d4d4d4';
    let bgColor = module.state === 'ready' ? '#ffffff' : 'rgba(255, 255, 255, 0.4)';
    
    // Status coloring
    let statusColor = null;
    if (module.state === 'ready') statusColor = '#10b981'; // emerald-500
    if (module.state === 'invalid') {
      statusColor = '#ef4444'; // red-500
      color = '#ef4444';
    }

    const svgProps = {
      width: "160",
      height: "96",
      viewBox: "0 0 160 96",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg"
    };

    const strokeWidth = 4;
    const commonRectProps = {
      x: "2",
      y: "2",
      width: "156",
      height: "92",
      rx: "8",
      fill: bgColor,
      stroke: statusColor || color,
      strokeWidth: strokeWidth,
      strokeDasharray: (module.state === 'ready' || module.state === 'invalid') ? "0" : "4 4"
    };

    switch(module.type) {
      case 'ZPC Straight':
        return (
          <svg {...svgProps}>
            <rect {...commonRectProps} />
            <path d="M20 5V91M40 5V91M60 5V91M80 5V91M100 5V91M120 5V91M140 5V91" stroke={color} strokeOpacity="0.2" strokeWidth="2" />
            <rect x="2" y="5" width="156" height="10" fill={statusColor || color} fillOpacity="0.05" />
            <rect x="2" y="81" width="156" height="10" fill={statusColor || color} fillOpacity="0.05" />
          </svg>
        );
      case 'ZPC Curve':
        return (
          <svg {...svgProps}>
             <rect {...commonRectProps} />
             <path d="M20 20C60 20 80 40 80 76" stroke={color} strokeOpacity="0.2" strokeWidth="3" fill="none" />
             <path d="M40 20C80 20 100 40 100 76" stroke={color} strokeOpacity="0.1" strokeWidth="3" fill="none" />
             <path d="M60 20C100 20 120 40 120 76" stroke={color} strokeOpacity="0.05" strokeWidth="3" fill="none" />
             <line x1="20" y1="20" x2="30" y2="10" stroke={color} strokeOpacity="0.2" />
             <line x1="50" y1="30" x2="60" y2="20" stroke={color} strokeOpacity="0.2" />
             <line x1="80" y1="76" x2="90" y2="86" stroke={color} strokeOpacity="0.2" />
          </svg>
        );
      case 'Transfer':
        return (
          <svg {...svgProps}>
            <rect {...commonRectProps} />
            <circle cx="48" cy="48" r="12" stroke={color} strokeWidth="2" strokeOpacity="0.2" />
            <circle cx="80" cy="48" r="12" stroke={color} strokeWidth="2" strokeOpacity="0.2" />
            <circle cx="112" cy="48" r="12" stroke={color} strokeWidth="2" strokeOpacity="0.2" />
            <rect x="30" y="10" width="100" height="4" rx="2" fill={color} fillOpacity="0.1" />
            <rect x="30" y="82" width="100" height="4" rx="2" fill={color} fillOpacity="0.1" />
          </svg>
        );
      case 'ZPC Incline':
        return (
          <svg {...svgProps}>
            <rect {...commonRectProps} />
            <path d="M10 80L150 16" stroke={color} strokeWidth="12" strokeOpacity="0.05" />
            <path d="M20 5V91M50 5V91M80 5V91M110 5V91M140 5V91" stroke={color} strokeOpacity="0.2" strokeWidth="1.5" />
            <circle cx="10" cy="80" r="4" fill={color} />
            <circle cx="150" cy="16" r="4" fill={color} />
          </svg>
        );
      default:
        return (
          <svg {...svgProps}>
            <rect {...commonRectProps} />
            <path d="M10 10L150 86M10 86L150 10" stroke={color} strokeOpacity="0.1" />
          </svg>
        );
    }
  };

  return (
    <motion.div
      drag
      dragMomentum={false}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={(_, info) => {
        setIsDragging(false);
        onDragEnd(info);
      }}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ 
        scale: isDragging ? 1.05 : 1, 
        opacity: 1,
        left: module.position.x,
        top: module.position.y,
        x: 0,
        y: 0,
        zIndex: isDragging || isSelected ? 50 : 0
      }}
      transition={{
        left: { type: 'spring', damping: 45, stiffness: 450, restDelta: 0.001 },
        top: { type: 'spring', damping: 45, stiffness: 450, restDelta: 0.001 },
        x: { duration: 0 },
        y: { duration: 0 },
        scale: { type: 'spring', damping: 25, stiffness: 350 }
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={cn(
        "absolute w-40 h-24 flex flex-col items-center justify-center rounded-xl cursor-grab active:cursor-grabbing transition-shadow group/node",
        isSelected && "shadow-2xl ring-2 ring-brand-900",
        isDragging && "shadow-2xl cursor-grabbing scale-[1.02]"
      )}
    >
       {/* UI Dots for Visual Feedback of Connection Points */}
       <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-brand-400 border-2 border-white shadow-sm z-20 group-hover/node:bg-brand-900 group-hover/node:scale-125 transition-all" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 rounded-full bg-brand-400 border-2 border-white shadow-sm z-20 group-hover/node:bg-brand-900 group-hover/node:scale-125 transition-all" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-brand-400 border-2 border-white shadow-sm z-20 group-hover/node:bg-brand-900 group-hover/node:scale-125 transition-all" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-brand-400 border-2 border-white shadow-sm z-20 group-hover/node:bg-brand-900 group-hover/node:scale-125 transition-all" />
       </div>

       <div className="absolute inset-0 pointer-events-none">
          {renderSVG()}
       </div>

       <AnimatePresence>
          {module.state === 'invalid' && (
            <motion.div 
              initial={{ y: 0, opacity: 0, scale: 0.8 }}
              animate={{ y: -10, opacity: 1, scale: 1 }}
              exit={{ y: 0, opacity: 0, scale: 0.8 }}
              className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap z-50 pointer-events-none"
            >
              <div className="bg-red-500 text-white px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-2xl flex items-center gap-2 border-2 border-white animate-bounce-subtle">
                <AlertCircle size={10} />
                {module.validationError || "Error detected"}
              </div>
              <div className="w-2 h-2 bg-red-500 rotate-45 mx-auto -mt-1 border-r-2 border-b-2 border-white"></div>
            </motion.div>
          )}
       </AnimatePresence>

        <div className={cn(
          "text-brand-900 font-bold text-[9px] uppercase tracking-widest flex items-center gap-1.5 bg-white/90 px-2 py-0.5 rounded backdrop-blur-sm shadow-sm border z-10 transition-colors",
          module.state === 'invalid' ? "border-red-200 text-red-600 bg-red-50/80" : "border-brand-100"
        )}>
          {module.state === 'ready' && <CheckCircle2 size={10} className="text-emerald-600" />}
          {module.state === 'rendering' && <RotateCw size={10} className="text-brand-600 animate-spin" />}
          {module.state === 'configured' && <Zap size={10} className="text-brand-900 fill-brand-900" />}
          {module.state === 'pending' && <AlertCircle size={10} className="text-amber-500" />}
          {module.state === 'invalid' && <AlertCircle size={10} className="text-red-500" />}
          {module.type}
        </div>
        
        <div className={cn(
          "absolute -top-10 left-1/2 -translate-x-1/2 flex items-center gap-2 transition-all z-20 pointer-events-none",
          (isSelected || isDragging) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1 group-hover/node:opacity-100 group-hover/node:translate-y-0"
        )}>
           <div className={cn(
             "text-[8px] font-black px-2 py-1 rounded shadow-lg uppercase tracking-[0.2em] text-white",
             module.state === 'ready' ? "bg-emerald-600" :
             module.state === 'rendering' ? "bg-brand-600" :
             module.state === 'configured' ? "bg-brand-900" :
             module.state === 'invalid' ? "bg-red-600" :
             "bg-amber-500"
           )}>
             {module.state === 'ready' ? 'Rendered' :
              module.state === 'rendering' ? 'Rendering...' :
              module.state === 'configured' ? 'Configured' :
              module.state === 'invalid' ? 'Invalid Connection' :
              'Pending'}
           </div>
        </div>
        
        <div className={cn(
          "absolute -right-12 top-1/2 -translate-y-1/2 flex flex-col gap-1 transition-all z-20",
          (isSelected || isDragging) ? "opacity-100 translate-x-0" : "opacity-0 translate-x-1 group-hover/node:opacity-100 group-hover/node:translate-x-0"
        )}>
           <button 
             onClick={(e) => {
               e.stopPropagation();
               setModules(prev => prev.filter(m => m.id !== module.id));
               setSelectedId(null);
             }} 
             className="p-1.5 bg-white border border-brand-200 rounded-lg hover:bg-red-50 text-brand-400 hover:text-red-600 transition-colors shadow-sm active:scale-90"
             title="Delete Module"
           >
             <Trash2 size={12} />
           </button>
        </div>
     </motion.div>
  );
}

function SelectField({ label, options }: { label: string; options: string[] }) {
  return (
    <div className="space-y-1.5 group">
      <label className="text-[10px] font-bold text-brand-400 uppercase tracking-widest ml-1 group-focus-within:text-brand-900 transition-colors">{label}</label>
      <div className="relative">
        <select className="w-full h-10 px-3 pr-8 bg-brand-50 border border-brand-100 rounded-xl text-xs font-bold appearance-none focus:outline-none focus:ring-2 focus:ring-brand-900/10 focus:border-brand-900 hover:bg-brand-100 transition-all cursor-pointer">
          {options.map(opt => <option key={opt} value={opt} className="bg-white text-brand-900 font-medium py-2">{opt}</option>)}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-brand-300">
          <ChevronRight size={14} className="rotate-90" />
        </div>
      </div>
    </div>
  );
}

function InputField({ label, placeholder, type = "text" }: { label: string; placeholder?: string; type?: string }) {
  return (
    <div className="space-y-1.5 group">
      <label className="text-[10px] font-bold text-brand-400 uppercase tracking-widest ml-1 group-focus-within:text-brand-900 transition-colors">{label}</label>
      <input 
        type={type} 
        placeholder={placeholder}
        className="w-full h-10 px-3 bg-brand-50 border border-brand-100 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-brand-900/10 focus:border-brand-900 hover:bg-brand-100 transition-all placeholder:text-brand-200" 
      />
    </div>
  );
}

function CheckboxField({ label }: { label: string }) {
  return (
    <label className="flex items-center gap-3 p-2 bg-brand-50/50 border border-brand-100 rounded-xl cursor-pointer hover:bg-brand-50 transition-colors group">
      <div className="relative flex items-center justify-center">
        <input type="checkbox" className="peer appearance-none w-4 h-4 rounded-md border-2 border-brand-200 checked:bg-brand-900 checked:border-brand-900 transition-all cursor-pointer" />
        <CheckCircle2 size={10} className="absolute text-white scale-0 peer-checked:scale-100 transition-transform pointer-events-none" />
      </div>
      <span className="text-[10px] font-bold text-brand-600 uppercase tracking-tight group-hover:text-brand-900 transition-colors">{label}</span>
    </label>
  );
}
