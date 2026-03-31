import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Signin from "./Components/Auth/Signin";
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Signin/>,
    },
    {
      path: "/about",
      element: <h1>About</h1>,
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
