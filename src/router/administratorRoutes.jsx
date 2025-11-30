import { lazy } from "react";

const AdminDashboardPage = lazy(() => import("../pages/administrator/Dashboard"));

const administratorRoutes = [{ path: "/dashboard", element: <AdminDashboardPage /> }];

export default administratorRoutes;
