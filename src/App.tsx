import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Shell } from './components/layout/Shell';
import QuotationsList from './pages/QuotationsList';
import CreateQuotation from './pages/CreateQuotation';
import LayoutBuilder from './pages/LayoutBuilder';
import BOMPreview from './pages/BOMPreview';
import QuotationDetail from './pages/QuotationDetail';
import AttachEngineeringBOM from './pages/AttachEngineeringBOM';
import Login from './pages/Login';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={
          <Shell>
            <Routes>
              <Route path="/" element={<Navigate to="/quotations" replace />} />
              <Route path="/quotations" element={<QuotationsList />} />
              <Route path="/quotations/new" element={<CreateQuotation />} />
              <Route path="/quotations/:id" element={<QuotationDetail />} />
              <Route path="/quotations/:id/builder" element={<LayoutBuilder />} />
              <Route path="/quotations/:id/bom" element={<BOMPreview />} />
              <Route path="/quotations/:id/engineering" element={<AttachEngineeringBOM />} />
              {/* Fallback for other settings/dashboard screens */}
              <Route path="*" element={<div className="p-8 text-brand-400 text-sm uppercase tracking-widest font-bold">Screen coming soon</div>} />
            </Routes>
          </Shell>
        } />
      </Routes>
    </BrowserRouter>
  );
}
