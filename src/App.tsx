import { Route, Routes } from "react-router-dom";

import FxUtilization from "./pages/fx-utilization/index";

import DashboardLayout from "@/layouts/dashboard";
import AnalyticsDashboard from "@/pages/Dashboard/analytics-dashboard";

function App() {
  return (
    <DashboardLayout>
      <Routes>
        {/* <Route element={<IndexPage />} path="/" /> */}
        <Route element={<AnalyticsDashboard />} path="/" />
        <Route element={<FxUtilization />} path="/fx-utilization" />
      </Routes>
    </DashboardLayout>
  );
}

export default App;
