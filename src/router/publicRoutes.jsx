import { lazy } from "react";

const LandingPage = lazy(() => import("../pages/public/LandingPage"));

const publicRoutes = [{ path: "/", element: <LandingPage /> }];

export default publicRoutes;
