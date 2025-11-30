import { lazy } from "react";

const UserDasboardPage = lazy(() => import("../pages/users/Dashboard"));

const administratorRoutes = [{ path: "/dashboard", element: <UserDasboardPage /> }];

export default administratorRoutes;
