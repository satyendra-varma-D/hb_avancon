/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AssetCategory = 'Straight' | 'Curve' | 'OTU' | 'Connector' | 'Custom';
export type AssetStatus = 'Active' | 'Inactive' | 'Draft';

export interface Asset {
  id: string; // Asset Code
  name: string;
  category: AssetCategory;
  description?: string;
  status: AssetStatus;
  variantsCount: number;
  connectionRules: {
    defined: boolean;
    count: number;
  };
  odooMapping: {
    mapped: boolean;
    pattern?: string;
  };
  lastUpdated: {
    at: string;
    by: string;
  };
  
  // Wizard specific data
  cadFile?: {
    name: string;
    urn: string;
    size: string;
    inventorVersion: string;
    status: 'Pending' | 'Translating' | 'Ready';
  };
  parameters?: {
    user: Parameter[];
    internal: Parameter[];
    iLogicRule: string;
  };
  parcelConstraints?: ParcelConstraints;
  visual?: {
    type: 'Rectangle' | 'Arc' | 'L-shape' | 'Custom SVG';
    svgData?: string;
  };
}

export interface Parameter {
  name: string;
  displayLabel: string;
  dataType: string;
  showToSalesperson: boolean;
  validValues: string[];
  defaultValue: any;
  order: number;
}

export interface ParcelConstraints {
  minWidth: number;
  maxWidth: number;
  minLength: number;
  maxLength: number;
  minWeight: number;
  maxWeight: number;
  minSpeed: number;
  maxSpeed: number;
  multiLevel: boolean;
  biDirectional: boolean;
}

export interface ConfigSettings {
  appName: string;
  defaultCategory: AssetCategory;
  allowCustomSpecs: boolean;
  themeMode: 'light' | 'dark' | 'system';
}
