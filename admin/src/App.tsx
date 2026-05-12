/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AssetListing from './components/AssetListing';
import AssetWizard from './components/AssetWizard';
import GlobalSettings from './components/GlobalSettings';
import UserManagement from './components/UserManagement';
import Quotations from './components/Quotations';
import { Asset } from './types';

const INITIAL_ASSETS: Asset[] = [
  {
    id: 'ZPC-STD-STR-01',
    name: 'ZPC Standard Straight',
    category: 'Straight',
    status: 'Active',
    variantsCount: 24,
    connectionRules: { defined: true, count: 5 },
    odooMapping: { mapped: true, pattern: 'ZPC-STR-{cw}-P{pitch}' },
    lastUpdated: { at: '10/05/2024', by: 'Admin_Sys' },
    description: 'Universal straight roller conveyor unit for medium load applications.'
  },
  {
    id: 'ZPC-CURVE-90',
    name: 'ZPC Curve 90°',
    category: 'Curve',
    status: 'Active',
    variantsCount: 12,
    connectionRules: { defined: true, count: 2 },
    odooMapping: { mapped: true, pattern: 'ZPC-CRV-90-{radius}' },
    lastUpdated: { at: '09/05/2024', by: 'Eng_Lead' },
    description: 'Precision curve unit with radial rollers for smooth package flow.'
  },
  {
    id: 'OTU-CORNER-1X4',
    name: 'OTU Corner 1x4',
    category: 'OTU',
    status: 'Active',
    variantsCount: 4,
    connectionRules: { defined: false, count: 0 },
    odooMapping: { mapped: true },
    lastUpdated: { at: '11/05/2024', by: 'Admin_Sys' },
    description: 'Orthogonal Transfer Unit for high-speed multi-directional sorting.'
  },
  {
    id: 'CONN-MOD-V2',
    name: 'Connector Module',
    category: 'Connector',
    status: 'Draft',
    variantsCount: 0,
    connectionRules: { defined: false, count: 0 },
    odooMapping: { mapped: false },
    lastUpdated: { at: '11/05/2024', by: 'Admin_Sys' },
    description: 'Specialized interface for bridging disparate conveyor heights.'
  },
  {
    id: 'ZPC-ARC-45',
    name: 'ZPC Variable Arc 45°',
    category: 'Curve',
    status: 'Inactive',
    variantsCount: 10,
    connectionRules: { defined: true, count: 1 },
    odooMapping: { mapped: false },
    lastUpdated: { at: '15/03/2024', by: 'Eng_Lead' },
    description: 'Standard 45-degree curve module (Legacy).'
  },
  {
    id: 'ZPC-HS-STR-02',
    name: 'HS Straight Module Pro',
    category: 'Straight',
    status: 'Active',
    variantsCount: 48,
    connectionRules: { defined: true, count: 8 },
    odooMapping: { mapped: true },
    lastUpdated: { at: '08/05/2024', by: 'Admin_Sys' },
    description: 'High-speed variant of the standard straight roller.'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('assets');
  const [assets, setAssets] = useState<Asset[]>(INITIAL_ASSETS);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState<Asset | undefined>(undefined);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleAddAsset = () => {
    setEditingAsset(undefined);
    setIsWizardOpen(true);
  };

  const handleEditAsset = (asset: Asset) => {
    setEditingAsset(asset);
    setIsWizardOpen(true);
  };

  const handleToggleStatus = (assetId: string) => {
    setAssets(assets.map(asset => {
      if (asset.id === assetId) {
        return {
          ...asset,
          status: asset.status === 'Active' ? 'Inactive' : 'Active'
        };
      }
      return asset;
    }));
  };

  const handleSaveAsset = (assetData: Partial<Asset>) => {
    if (editingAsset) {
      setAssets(assets.map(a => a.id === editingAsset.id ? { ...a, ...assetData } as Asset : a));
    } else {
      const today = new Date();
      const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;
      const newAsset: Asset = {
        ...assetData,
        lastUpdated: { at: formattedDate, by: 'Admin' },
      } as Asset;
      setAssets([newAsset, ...assets]);
    }
    setIsWizardOpen(false);
  };

  const renderContent = () => {
    if (isWizardOpen) {
      return (
        <AssetWizard
          asset={editingAsset}
          isSidebarCollapsed={isSidebarCollapsed}
          onSave={handleSaveAsset}
          onCancel={() => setIsWizardOpen(false)}
        />
      );
    }

    switch (activeTab) {
      case 'assets':
        return (
          <AssetListing
            assets={assets}
            onAddAsset={handleAddAsset}
            onEditAsset={handleEditAsset}
            onToggleStatus={handleToggleStatus}
          />
        );
      case 'quotations':
        return <Quotations />;
      case 'users':
        return <UserManagement />;
      case 'settings':
        return <GlobalSettings />;
      default:
        return (
          <AssetListing
            assets={assets}
            onAddAsset={handleAddAsset}
            onEditAsset={handleEditAsset}
            onToggleStatus={handleToggleStatus}
          />
        );
    }
  };

  return (
    <div className="flex h-screen bg-brand-50 text-brand-900 selection:bg-brand-900/10 selection:text-brand-900 font-sans overflow-hidden">
      <Sidebar 
        activeTab={activeTab === 'assets' ? 'assets' : activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setIsWizardOpen(false);
        }}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />
      
      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + (isWizardOpen ? '-wizard' : '')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

