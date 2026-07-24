import React from "react";
import { createRoot } from "react-dom/client";
import {createBrowserRouter,RouterProvider} from "react-router-dom";

import SiteLayout from "./layouts/SiteLayout";
import Home from "./pages/Home";
import Reserve from "./pages/Reserve";
import Transit from "./components/component/Transit";
import Search from "./pages/Search";
import MapPage from "./pages/MapPage";

import Dashboard from "./pages/DBViewer";
import Login from "./pages/Login";
import { AuthProvider } from './lib/auth';
import ProtectedRoute from './lib/ProtectedRoute';
import SignUp from "./pages/SignUp";
import RefoundCommuterPass from "./pages/RefoundCommuterPass";
import Ana from "./pages/Ana";
import Navitime from "./components/Navitime";
import UserInfo from "./pages/UserInfo";
import Admin from "./pages/Admin";
import WalkingMap from "./components/map/WalkingMap";
import RouteMap from "./components/map/RouteMap";
import RouteTransit from "./components/map/RouteTransit";
import UseAI from "./components/AI/UseLlama";
import Sites from "./pages/Sites";
import SiteDetail from "./pages/SiteDetail";
import Tasks from "./pages/Tasks";
import Photos from "./pages/Photos";
import Reports from "./pages/Reports"
import SiteAdd from "./pages/SiteAdd";
import Schedule from "./pages/Schedule";
import PhotoUpload from "./pages/PhotoUpload";
import ReportNew from "./pages/ReportNew";
import Daily from "./pages/Daily";
import Settings from "./pages/Settings";
import LeaderSite from "./pages/LeaderSite";
import AdminSite from "./pages/AdminSite";
import Notifications from "./pages/Notification";
import Dispatch from "./pages/Dispatch";
import DispatchNew from "./pages/DispatchNew";
import Routes from "./pages/Routes";
import RoutesOptimize from "./pages/RoutesOptimize";
import Loading from "./pages/Loading";
import LoadingCalc from "./pages/LoadingCalc";
import VehicleDetail from "./pages/VehicleDetail";
import Drivers from "./pages/Drivers";
import DriverDetail from "./pages/DriverDetail";
import DriversAssign from "./pages/DriversAssign";
import DriverHistory from "./pages/DriverHistory";
import DriverAttendance from "./pages/DriverAttendance";
import DriverTasks from "./pages/DriverTasks";
import DriverDashboard from "./pages/DriverDashboard";
import SalesCustomers from "./pages/SalesCustomers";
import SalesProjects from "./pages/SalesProjects";
import SalesQuotes from "./pages/SalesQuotes";
import CustomerDetail from "./pages/CustomerDetail";
import ProjectDetail from "./pages/ProjectDetail";
import QuoteDetail from "./pages/QuoteDetail";
import SalesDashboard from "./pages/SalesDashboard";
import SalesNotes from "./pages/SalesNotes";
import SalesNoteNew from "./pages/SalesNoteNew";
import ServiceReservations from "./pages/ServiceReservations";
import ReservationDetail from "./pages/ReservationDetail";
import ReservationNew from "./pages/ReservationNew";
import ServiceCustomers from "./pages/ServiceCustomers";
import ServiceInventory from "./pages/ServideInventory";
import ServiceCustomerDetail from "./pages/ServiceSustomerDetail";
import ServiceSales from "./pages/ServiceSales";
import ServiceSalesMonthly from "./pages/ServiceSalesMonthly";
import ServiceSalesAnnual from "./pages/ServiceSalesAnnual";
import OfficeAttendance from "./pages/OfficeAttendance";
import OfficeAttendanceNew from "./pages/OfficeAttendanceNew";
import OfficeAttendanceDetail from "./pages/OfficeAttendanceDetail";
import OfficeAttendanceEdit from "./pages/OfficeAttendanceEdit";
import SalesQuoteNew from "./pages/SalesQuoteNew";
import NewSalesProject from "./pages/NewSalesProject";
import {WhisperStream} from "./components/WhisperStream.tsx";
 const router = createBrowserRouter([
  { path: "/login", element: <Login /> },
  { path: "/sigunup", element: <SignUp /> },

  {
    path: "/",
    element: (
      <ProtectedRoute>
        <SiteLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Home /> },
      { path: "ana", element: <Ana /> },
      { path: "navitime", element: <Navitime /> },
      { path: "reserve", element: <Reserve /> },
      { path: "transit", element: <Transit /> },
      { path: "search", element: <Search /> },
      { path: "map", element: <MapPage /> },
      { path: "walkingMap", element: <WalkingMap /> },
      { path: "routeMap", element: <RouteMap /> },
      { path: "routeTransit", element: <RouteTransit /> },
      { path: "userInfo", element: <UserInfo /> },
      { path: "useAI", element: <UseAI /> },
      { path: "refoundCommuterPass", element: <RefoundCommuterPass /> },
      { path: "dashboard", element: <Dashboard /> },
      { path: "admin", element: <Admin /> },
      { path: "sites", element: <Sites /> },
      { path: "siteDetail", element: <SiteDetail /> },
      { path: "tasks", element: <Tasks /> },
      { path: "photos", element: <Photos /> },
      { path: "reports", element: <Reports /> },
      { path: "sites/add", element: <SiteAdd /> },
      { path: "schedule", element: <Schedule /> },
      { path: "photos/upload", element: <PhotoUpload /> },
      { path: "reports/new", element: <ReportNew /> },
      { path: "daily", element: <Daily /> },
      { path: "settings", element: <Settings /> },
      { path: "leader/site/:id", element: <LeaderSite /> },
      { path: "admin/site/:id", element: <AdminSite /> },
      { path: "notifications", element: <Notifications /> },
      { path: "dispatch", element: <Dispatch /> },
      { path: "dispatch/new", element: <DispatchNew /> },
      { path: "routes", element: <Routes /> },
      { path: "routes/optimize", element: <RoutesOptimize /> },
      { path: "loading", element: <Loading /> },
      { path: "loading/calc", element: <LoadingCalc /> },
      { path: "vehicle/:id", element: <VehicleDetail /> },
      { path: "drivers", element: <Drivers /> },
      { path: "driver/:id", element: <DriverDetail /> },
      { path: "drivers/assign", element: <DriversAssign /> },
      { path: "driver/history", element: <DriverHistory /> },
      { path: "driver/attendance", element: <DriverAttendance /> },
      { path: "driver/tasks", element: <DriverTasks /> },
      { path: "driver/dashboard", element: <DriverDashboard /> },
      { path: "sales/customers", element: <SalesCustomers /> },
      { path: "sales/customers/:id", element: <CustomerDetail /> },
      { path: "sales/projects", element: <SalesProjects /> },
      { path: "sales/projects/new", element: <NewSalesProject /> },
      { path: "sales/projects/:id", element: <ProjectDetail /> },
      { path: "sales/quotes", element: <SalesQuotes /> },
      { path: "sales/quotes/new", element: <SalesQuoteNew /> },
      { path: "sales/quotes/:id", element: <QuoteDetail /> },
      { path: "sales/dashboard", element: <SalesDashboard /> },
      { path: "sales/notes", element: <SalesNotes /> },
      { path: "sales/notes/new", element: <SalesNoteNew /> },
      { path: "sales/notes/:id", element: <SalesNotes /> },
      { path: "service/reservations", element: <ServiceReservations /> },
      { path: "service/reservations/:id", element: <ReservationDetail /> },
      { path: "service/reservations/new", element: <ReservationNew /> },
      { path: "service/customers", element: <ServiceCustomers /> },
      { path: "service/inventory", element: <ServiceInventory /> },
      { path: "service/customers/:id", element: <ServiceCustomerDetail /> },
      { path: "service/sales", element: <ServiceSales /> },
      { path: "sales/reports/monthly", element: <ServiceSalesMonthly /> },
      { path: "sales/reports/annual", element: <ServiceSalesAnnual /> },
      { path: "office/attendance", element: <OfficeAttendance /> },
      { path: "office/attendance/new", element: <OfficeAttendanceNew /> },
      { path: "office/attendance/:id", element: <OfficeAttendanceDetail /> },
      { path: "office/attendance/:id/edit", element: <OfficeAttendanceEdit /> },
      { path: "whisper", element: <WhisperStream /> },
    ],
  },

  { path: "*", element: <div style={{ padding: 24 }}>Not Found</div> },
],
{
    basename: "/app",
  }
);


function App() {
  return (
    <React.StrictMode>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </React.StrictMode>
  );
}

createRoot(document.getElementById("root")!).render(<App />);