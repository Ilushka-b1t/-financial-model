import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { DashboardPage } from "@/pages/DashboardPage";
import { FinancialModelPage } from "@/pages/FinancialModelPage";
import { ComparisonPage } from "@/pages/ComparisonPage";
import { ConceptInputsPage } from "@/pages/ConceptInputsPage";


export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="financial-model" element={<FinancialModelPage />} />
          <Route path="comparison" element={<ComparisonPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route path="concept-inputs" element={<ConceptInputsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;