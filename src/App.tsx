import { Route, Routes } from "react-router-dom";

import IndexPage from "@/pages/index";
import FxUtilization from "@/pages/fx-utilization";
import DashboardLayout from "@/layouts/dashboard";

function App() {
  return (
    <DashboardLayout>
      <Routes>
        <Route element={<IndexPage />} path="/" />
        <Route element={<FxUtilization />} path="/fx-utilization" />
      </Routes>
    </DashboardLayout>
  );
}

export default App;
