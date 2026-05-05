export type QuotationStatus = 
  | 'Draft' 
  | 'Submitted to Odoo' 
  | 'Completed'
  | 'Archived';

export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  country: string;
  type: 'OEM' | 'End Customer';
  currency: string;
}

export interface ParcelSpecs {
  maxLength: number;
  maxWidth: number;
  minLength: number;
  minWidth: number;
  maxWeight: number;
  requiredSpeed: number;
}

export interface ModuleVariant {
  category?: string;
  cw?: string;
  preConfig?: string;
  pitch?: string;
  rollerType?: string;
  rollerOptions?: string;
  customLength?: number;
  zoneLength?: number;
  standardLength?: number;
  biDirectional?: boolean;
  conveyingHeightFrom?: number;
  conveyingHeightTo?: number;
  multiLevel?: boolean;
}

export interface ConveyorModule {
  id: string;
  type: 'ZPC Straight' | 'ZPC Curve' | 'Transfer' | 'ZPC Incline';
  position: { x: number; y: number };
  rotation: number;
  variant: ModuleVariant;
  state: 'pending' | 'configured' | 'rendering' | 'ready' | 'invalid';
}

export interface Quotation {
  id: string;
  projectId: string;
  projectName: string;
  description?: string;
  salesOrderNo?: string;
  customer: Customer;
  parcelSpecs: ParcelSpecs;
  status: QuotationStatus;
  createdAt: string;
  updatedAt: string;
}
