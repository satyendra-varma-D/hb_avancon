import { Search, PlusCircle, Filter, MoreHorizontal, User, Edit2, ShieldAlert, ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface UserData {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Sales' | 'Engineering';
  status: 'Active' | 'Inactive';
  lastLogin: string;
}

const INITIAL_USERS: UserData[] = [
  { id: '1', name: 'Manali Ruchandani', email: 'manali@avancon.com', role: 'Admin', status: 'Active', lastLogin: '11/05/2024' },
  { id: '2', name: 'John Doe', email: 'john.doe@avancon.com', role: 'Sales', status: 'Active', lastLogin: '10/05/2024' },
  { id: '3', name: 'Emily Smith', email: 'emily.smith@avancon.com', role: 'Engineering', status: 'Inactive', lastLogin: '05/05/2024' },
  { id: '4', name: 'Alex Johnson', email: 'alex.j@avancon.com', role: 'Sales', status: 'Active', lastLogin: '09/05/2024' },
];

function ActionMenu({ userId }: { userId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-brand-400 hover:text-brand-900 transition-colors"
      >
        <MoreHorizontal size={18} />
      </button>
      
      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-brand-200 rounded-xl shadow-xl z-50 overflow-hidden">
          <button className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-brand-700 hover:bg-brand-50 transition-colors text-left border-b border-brand-50">
            <Edit2 size={14} />
            Edit User
          </button>
          <button className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-brand-700 hover:bg-brand-50 transition-colors text-left">
            <ShieldAlert size={14} />
            Change Status
          </button>
        </div>
      )}
    </div>
  );
}

function RoleDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState('Sales');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const options = ['Sales', 'Engineering', 'Admin'];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="space-y-1.5 relative" ref={dropdownRef}>
      <label className="text-[10px] font-bold text-brand-500 uppercase tracking-widest">Role</label>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2.5 bg-brand-50 border border-brand-200 rounded-xl text-sm font-bold flex items-center justify-between outline-hidden transition-all hover:border-brand-300"
      >
        <span className="text-brand-900">{selected}</span>
        <ChevronDown size={14} className={`text-brand-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-[110] left-0 right-0 top-full mt-2 bg-white border border-brand-200 rounded-xl shadow-2xl overflow-hidden"
          >
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => {
                  setSelected(opt);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-2.5 text-left text-xs font-bold transition-colors ${
                  selected === opt 
                    ? 'bg-brand-900 text-white' 
                    : 'text-brand-500 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                {opt}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function UserManagement() {
  const [users] = useState<UserData[]>(INITIAL_USERS);
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-brand-900 tracking-tight">User Management</h2>
          <p className="text-brand-500 text-sm mt-1">Manage platform access and user roles.</p>
        </div>
        <button 
          onClick={() => setIsAddUserOpen(true)}
          className="bg-brand-900 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-brand-800 transition-all shadow-md active:scale-[0.98]"
        >
          <PlusCircle size={20} />
          Add User
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-brand-200 shadow-soft overflow-hidden">
        <div className="p-6 border-b border-brand-100 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name, email or role..."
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
                <th className="px-6 py-4 text-[10px] font-bold text-brand-500 uppercase tracking-widest">Name / Email</th>
                <th className="px-6 py-4 text-[10px] font-bold text-brand-500 uppercase tracking-widest text-center">Role</th>
                <th className="px-6 py-4 text-[10px] font-bold text-brand-500 uppercase tracking-widest text-center">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-brand-500 uppercase tracking-widest text-center">Last Login</th>
                <th className="px-6 py-4 text-[10px] font-bold text-brand-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-brand-50/30 transition-colors">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-brand-100 flex items-center justify-center text-brand-400 border border-brand-200">
                        <User size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-brand-900 leading-none">{user.name}</p>
                        <p className="text-xs text-brand-500 mt-1">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className="px-3 py-1 bg-brand-100 border border-brand-200 text-brand-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 border border-brand-100 rounded-full">
                      <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-brand-900' : 'bg-brand-300'}`} />
                      <span className="text-[10px] font-bold text-brand-600 uppercase tracking-wider">{user.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center text-xs font-medium text-brand-500">
                    {user.lastLogin}
                  </td>
                  <td className="px-6 py-5 text-right">
                    <ActionMenu userId={user.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isAddUserOpen && (
        <div className="fixed inset-0 bg-brand-950/20 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl p-8 space-y-6">
            <h3 className="text-xl font-bold text-brand-900">Add New User</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-brand-500 uppercase tracking-widest">Full Name</label>
                  <input type="text" className="w-full px-4 py-2.5 bg-brand-50 border border-brand-200 rounded-xl text-sm font-bold outline-hidden" placeholder="John Doe" />
                </div>
                <RoleDropdown />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-brand-500 uppercase tracking-widest">Email Address</label>
                <input type="email" className="w-full px-4 py-2.5 bg-brand-50 border border-brand-200 rounded-xl text-sm font-bold outline-hidden" placeholder="john@avancon.com" />
              </div>
            </div>
            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => setIsAddUserOpen(false)}
                className="flex-1 px-6 py-3 border border-brand-200 rounded-xl font-bold text-brand-600 hover:bg-brand-50 transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={() => setIsAddUserOpen(false)}
                className="flex-1 px-6 py-3 bg-brand-900 text-white rounded-xl font-bold hover:bg-brand-800 transition-all shadow-md active:scale-[0.98]"
              >
                Add User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
