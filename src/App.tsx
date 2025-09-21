import { Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import Signup from "./pages/signUp";
import { Toaster } from "react-hot-toast";
import ProjectManger from "./pages/project-manager/dashboard"
import SuperAdmin from "./pages/super-admin/dashboard"
import TeamLead from "./pages/team-lead/dashboard"
import ProtectedRoute from "./components/protectRoute";
import SuperAdminProjectManager from "./pages/super-admin/project-manager"
import { roleString } from "./utils/common";


export default function App() {

  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/project-manager/dashboard" element={
          <ProtectedRoute allowedRoles={roleString.project_manager}>
            <ProjectManger />
          </ProtectedRoute>
        } />
        <Route path="/super-admin/dashboard" element={
          <ProtectedRoute allowedRoles={roleString.super_admin}>
            <SuperAdmin />
          </ProtectedRoute>
        } />
        <Route path="super-admin/project-manager" element={<ProtectedRoute allowedRoles={roleString.super_admin}>
          <SuperAdminProjectManager />
        </ProtectedRoute>} />
        
        <Route path="/team-lead/dashboard" element={
          <ProtectedRoute allowedRoles={roleString.team_lead}>
            <TeamLead />
          </ProtectedRoute>
        } />
      </Routes>
    </>
  );
}
