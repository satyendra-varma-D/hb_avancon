import { useState } from 'react';
import { Lock, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-brand-50 flex flex-col items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white p-10 rounded-[2.5rem] border border-brand-200 shadow-2xl space-y-8"
      >
        <div className="text-center space-y-4">
          <img 
            src="https://avancon.com/wp-content/uploads/2019/02/avancon-logo-standard-1.svg" 
            alt="Avancon Logo" 
            className="h-10 w-auto grayscale mx-auto mb-6"
          />
          <h1 className="text-2xl font-bold tracking-tight text-brand-900 uppercase">Sales Configurator</h1>
          <p className="text-sm text-brand-500 uppercase tracking-widest">Enterprise Access</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-brand-400 uppercase tracking-widest ml-1">Work Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-300" size={18} />
              <input 
                type="email"
                className="w-full pl-10 pr-4 py-3 bg-brand-50 border border-brand-200 rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-900 transition-all font-mono"
                placeholder="agent@avancon.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-brand-400 uppercase tracking-widest ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-300" size={18} />
              <input 
                type="password"
                className="w-full pl-10 pr-4 py-3 bg-brand-50 border border-brand-200 rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-900 transition-all font-mono"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
        </div>

        <button className="w-full bg-brand-900 text-white py-4 rounded-2xl font-bold text-sm tracking-[0.25em] flex items-center justify-center gap-2 hover:bg-brand-800 transition-all shadow-lg active:scale-95 group">
          SIGN IN
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="pt-4 text-center">
            <button className="text-[10px] font-bold text-brand-400 uppercase tracking-widest hover:text-brand-900 transition-colors">
              Forgot password?
            </button>
        </div>
      </motion.div>
      
      <p className="mt-8 text-[10px] text-brand-400 uppercase tracking-[0.3em] font-medium">
        Integrated with Odoo Enterprise • © 2026 Avancon SA
      </p>
    </div>
  );
}
