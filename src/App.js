import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import { getRole } from "./utils/auth";

function App() {
  const role = getRole();

  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/admin/dashboard"
        element={role === "admin" ? <AdminDashboard /> : <Navigate to="/" />}
      />

      <Route
        path="/customer/dashboard"
        element={
          role === "customer" ? <CustomerDashboard /> : <Navigate to="/" />
        }
      />
    </Routes>
  );
}

export default App;
