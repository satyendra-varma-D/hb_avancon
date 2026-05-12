import { QuotationStatus } from "../types";
import { cn } from "../lib/utils";

const statusStyles: Record<QuotationStatus, string> = {
  'Draft': 'bg-brand-100 text-brand-600',
  'Submitted to Odoo': 'bg-brand-900 text-brand-50 shadow-sm shadow-brand-900/10',
  'Completed': 'bg-brand-50 text-brand-400 border border-brand-200',
  'Archived': 'bg-red-50 text-red-400 border border-red-100 italic opacity-60',
};

export function StatusBadge({ status, className }: { status: QuotationStatus; className?: string }) {
  return (
    <span className={cn(
      "px-2.5 py-0.5 rounded-full text-xs font-medium uppercase tracking-wider",
      statusStyles[status],
      className
    )}>
      {status}
    </span>
  );
}
