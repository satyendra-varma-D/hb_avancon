import { Search, Filter, Plus, MoreHorizontal, Edit2, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { Asset } from '../types';

interface ActionMenuProps {
  asset: Asset;
  onEdit: (asset: Asset) => void;
  onToggle: (id: string) => void;
}

function ActionMenu({ asset, onEdit, onToggle }: ActionMenuProps) {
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
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className="p-2 text-brand-400 hover:text-brand-900 transition-colors"
      >
        <MoreHorizontal size={18} />
      </button>
      
      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-brand-200 rounded-xl shadow-xl z-50 overflow-hidden">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onEdit(asset);
              setIsOpen(false);
            }}
            className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-brand-700 hover:bg-brand-50 transition-colors text-left border-b border-brand-50"
          >
            <Edit2 size={14} />
            Edit Asset
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onToggle(asset.id);
              setIsOpen(false);
            }}
            className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-brand-700 hover:bg-brand-50 transition-colors text-left"
          >
            <ShieldAlert size={14} />
            Change Status
          </button>
        </div>
      )}
    </div>
  );
}

interface AssetListingProps {
  assets: Asset[];
  onAddAsset: () => void;
  onEditAsset: (asset: Asset) => void;
  onToggleStatus: (assetId: string) => void;
}

export default function AssetListing({ assets, onAddAsset, onEditAsset, onToggleStatus }: AssetListingProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-brand-900 tracking-tight">Asset Master</h2>
          <p className="text-brand-500 text-sm mt-1">Manage and configure your configuration modules and components.</p>
        </div>
        <button
          onClick={onAddAsset}
          className="bg-brand-900 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 hover:bg-brand-800 transition-all active:scale-[0.98] shadow-sm"
        >
          <Plus size={18} />
          Add New Asset
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-brand-200 shadow-soft flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-400 group-focus-within:text-brand-900 transition-colors" size={18} />
          <input
            type="text"
            placeholder="Search by name or code..."
            className="w-full pl-10 pr-4 py-2 bg-brand-50 border border-brand-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-900/10 focus:border-brand-900 transition-all"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <select className="px-4 py-2 bg-brand-50 border border-brand-200 rounded-xl text-sm font-medium focus:outline-hidden appearance-none pr-8 relative">
            <option>Engineering Category: All</option>
            <option>Straight</option>
            <option>Curve</option>
            <option>OTU</option>
            <option>Connector</option>
          </select>
          <select className="px-4 py-2 bg-brand-50 border border-brand-200 rounded-xl text-sm font-medium focus:outline-hidden appearance-none pr-8 relative text-brand-900">
            <option>Status: All</option>
            <option>Active</option>
            <option>Inactive</option>
            <option>Draft</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2 border border-brand-200 rounded-xl text-sm font-medium text-brand-600 hover:bg-brand-50 transition-all">
            <Filter size={16} />
            Filters
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-2xl border border-brand-200 overflow-hidden shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-brand-100 bg-brand-50/30">
                <th className="px-6 py-4 text-xs font-bold text-brand-400 uppercase tracking-wider">Asset Name</th>
                <th className="px-6 py-4 text-xs font-bold text-brand-400 uppercase tracking-wider">Code</th>
                <th className="px-6 py-4 text-xs font-bold text-brand-400 uppercase tracking-wider">Engineering Category</th>
                <th className="px-6 py-4 text-xs font-bold text-brand-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-brand-400 uppercase tracking-wider">Last Updated</th>
                <th className="px-6 py-4 text-xs font-bold text-brand-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-50">
              {assets.length > 0 ? (
                assets.map((asset, index) => (
                  <motion.tr
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    key={asset.id}
                    className="hover:bg-brand-50/50 transition-colors group cursor-pointer"
                    onClick={() => onEditAsset(asset)}
                  >
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-brand-900 hover:underline">{asset.name}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-mono font-bold text-brand-500 uppercase tracking-wider">{asset.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-300" />
                        <span className="text-xs font-bold text-brand-600">{asset.category}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        asset.status === 'Active' ? 'bg-brand-900 text-white' :
                        asset.status === 'Draft' ? 'bg-brand-100 text-brand-700' :
                        'bg-brand-50 border border-brand-200 text-brand-400'
                      }`}>
                        {asset.status}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-bold text-brand-600 font-mono tracking-tight">{asset.lastUpdated.at}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <ActionMenu 
                        asset={asset} 
                        onEdit={onEditAsset} 
                        onToggle={onToggleStatus} 
                      />
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center">
                    <div className="max-w-xs mx-auto">
                      <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-200">
                        <Search size={32} />
                      </div>
                      <h3 className="text-brand-900 font-bold">No assets yet</h3>
                      <p className="text-brand-500 text-sm mt-2">Add your first asset to get started with the configuration engine.</p>
                      <button
                        onClick={onAddAsset}
                        className="mt-6 inline-flex items-center gap-2 bg-brand-900 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-brand-800 transition-all active:scale-[0.98]"
                      >
                        <Plus size={18} />
                        Add Asset
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-brand-100 bg-brand-50/20 flex items-center justify-between">
          <p className="text-xs text-brand-500 font-bold">
            <span className="text-brand-900 font-mono">{assets.length}</span> Assets Available
          </p>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 text-xs font-bold text-brand-400 disabled:opacity-50" disabled>Previous</button>
            <button className="w-8 h-8 flex items-center justify-center text-xs font-bold text-brand-900 bg-white border border-brand-200 rounded-lg shadow-sm">1</button>
            <button className="px-3 py-1.5 text-xs font-bold text-brand-400 disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
