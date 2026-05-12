import { Activity, Package, Users, AlertCircle, ArrowUpRight, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard() {
  const stats = [
    { label: 'Registered Assets', value: '1,284', trend: '+12%', icon: Package, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'System Uptime', value: '99.98%', trend: 'Stable', icon: Activity, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Daily Requests', value: '42.5k', trend: '+24%', icon: TrendingUp, color: 'text-brand-900', bg: 'bg-brand-50' },
    { label: 'Pending Updates', value: '14', trend: 'Critical', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-brand-900 tracking-tight">Infrastructure Overview</h2>
        <p className="text-brand-500 text-sm mt-1">Real-time health and performance metrics for the Avancon network.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-brand-200 shadow-soft group hover:border-brand-900 transition-all cursor-default"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color} group-hover:bg-brand-900 group-hover:text-white transition-colors`}>
                <stat.icon size={22} />
              </div>
              <div className="flex items-center gap-1 text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-brand-50 text-brand-600">
                {stat.trend}
              </div>
            </div>
            <p className="text-xs font-semibold text-brand-500 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-2xl font-bold text-brand-900 mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-brand-200 shadow-soft overflow-hidden">
          <div className="p-6 border-b border-brand-100 flex justify-between items-center bg-brand-50/30">
            <h3 className="font-bold text-brand-900">Recent System Activity</h3>
            <button className="text-xs font-bold text-brand-500 hover:text-brand-900 flex items-center gap-1 transition-all">
              View Log History <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="p-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-4 p-4 hover:bg-brand-50 rounded-xl transition-all border-b border-transparent last:border-0">
                <div className="w-2 h-2 rounded-full bg-brand-200" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-brand-900">Module Update: Roller-A{i}24</p>
                  <p className="text-xs text-brand-500">Administrator modified technical dimensions for unit compatibility.</p>
                </div>
                <p className="text-[10px] font-mono font-bold text-brand-400">14:0{i} PM</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-brand-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
            <h3 className="text-lg font-bold mb-2 relative z-10">Infrastructure Health</h3>
            <p className="text-xs text-white/70 leading-relaxed mb-6 relative z-10">Global services are running within optimal parameters. No issues detected in regional data clusters.</p>
            <div className="flex justify-between items-end relative z-10">
              <div>
                <p className="text-2xl font-mono font-bold">100%</p>
                <p className="text-[10px] uppercase font-bold text-white/50 tracking-widest leading-none">Healthy</p>
              </div>
              <Activity size={32} className="text-white/20" />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-brand-200 p-6 shadow-soft">
            <h4 className="text-sm font-bold text-brand-900 mb-4 flex items-center gap-2">
              <Users size={16} className="text-brand-400" />
              Active System Users
            </h4>
            <div className="space-y-4">
              {[1, 2, 3].map((u) => (
                <div key={u} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-[10px] font-bold text-brand-600">
                    JD
                  </div>
                  <div>
                    <p className="text-xs font-bold text-brand-900">User_{u*102}</p>
                    <p className="text-[9px] text-emerald-500 font-bold uppercase tracking-widest">Active Now</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
