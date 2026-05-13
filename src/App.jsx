import Signup from "./Components/Auth/Signup";
import Signin from "./Components/Auth/Signin";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ReportDashbaord from "./Components/App/Reports/ReportDashbaord";
// import Dashboard from "./Components/App/Myspace/Dashboard/Dashboard";
// import AppLayout from "./Components/App/AppLayout";
// import Myspace from "./Components/App/Myspace/Myspace";
// import Matrix from "./Components/App/Myspace/Matrix/Matrix";
import ProtectedRoute from "./ProtectedRoute";
import { useEffect } from "react";
import { checkAuth } from "./Features/Auth/authThunks";
import { useDispatch } from "react-redux";
import Home from "./Components/App/home/Home";
import MetaCallback from "./Components/App/home/MetaCallback";
import AdAccounts from "./Components/App/home/AdAccounts";
import Campaigns from "./Components/App/home/Campaigns";
import Navbar from "./Components/App/Navbar";
import AppLayout from "./Components/App/AppLayout";
import Settings from "./Components/App/Settings";
import CreateReportOverlay from "./Components/App/Reports/CreateReportOverlay";
const router = createBrowserRouter([
  // public routes
  { path: "/", element: <Signin /> },
  { path: "/signin", element: <Signin /> },

  { path: "/signup", element: <Signup /> },
  // // protected app routes

  // {
  //   path: "/app/meta",
  //   element: (
  //     <ProtectedRoute>
  //       <MetaCallback />
  //     </ProtectedRoute>
  //   ),
  // },
  // {
  //   path: "/app/meta/adAccounts",
  //   element: (
  //     <ProtectedRoute>
  //       <AdAccounts />
  //     </ProtectedRoute>
  //   ),
  // },
  // {
  //   path: "/app/meta/campaigns",
  //   element: (
  //     <ProtectedRoute>
  //       <Campaigns />
  //     </ProtectedRoute>
  //   ),
  // },

  {
    path: "/app",
    // element: <Navbar />,
    element: (<ProtectedRoute>
      <AppLayout/>
    </ProtectedRoute>),
    children: [
      {
        index: true,
        element: <ReportDashbaord />,
      },
      {
        path: "reports",
        element: <ReportDashbaord />,
        children:[
          {
            path:"createNew",
            element:<CreateReportOverlay/>
          }
        ]
      },

      {
        path: "settings",
        element: <Settings />,
      },
    ],
  },
]);

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);
  return <RouterProvider router={router} />;
}
