import * as React from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import APP from "./APP";
import Deviceall from "./Device/Deviceall";
import AllApi from "./Feature/allApi";
import AllSingleProduct from "./SingleProduct/AllSingleProduct";
import { AllData } from "./Data/AllData";
import AllPruducts from "./Producta/AllPruducts";
import AllCart from "./cart/AllCart";

const router = createBrowserRouter([
  {
    path: "/",
    element: <APP />,
  },
  {
    path: "device",
    element: <Deviceall />,
  },
  {
    path: "feature",
    element: <AllApi />,
  },
  {
    path: "products",
    element: <AllPruducts />,
  },
  {
    path: "cart",
    element: <AllCart />,
  },
  {
    path: "/singleproduct/:id",
    element: <AllSingleProduct />,
  },
]);

createRoot(document.getElementById("root")).render(
  <AllData>
    <RouterProvider router={router} />,
  </AllData>
);
