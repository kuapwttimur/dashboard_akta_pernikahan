import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "../pages/Login";
import DashboardLayouts from "../layouts/DashboardLayouts";
import DataPernikahan from "../pages/DataPernikahan";
import ProtectedRoute from "./ProtectedRoute";
import Dashboard from "../pages/Dashboard";
import { useAuth } from "../assets/hooks/useAuth";
import LoadingPage from "../component/LoadingPage";

export default function AppRouter() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <LoadingPage/>; // atau spinner
  }

  const router = createBrowserRouter([
    { path: "/login", element: <Login /> },
    {
      element: <ProtectedRoute isAuthenticated={isAuthenticated} />,
      children: [
        {
          element: <DashboardLayouts />,
          children: [
            { path: "/", element: <Dashboard /> },
            { path: "/data-pernikahan", element: <DataPernikahan /> },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}
