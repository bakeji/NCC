import DashboardLayout from "@/app/admin/(admin)/layout"
import DashboardPage from "@/components/admin/audio/dashboardPage";
import ProtectedRoute from "@/components/protectedRoutes";


export default function AdminPage() {
  return (
    <ProtectedRoute>
      <DashboardPage />

    </ProtectedRoute>


  );
}