import Home from "./pages/Home"
import "./App.css"
import Layout from "./pages/Layout"
import Brand from "./pages/Brand"
import Dostavka from "./pages/Dostavka"
import Catalog from "./pages/Catalog"
import { createBrowserRouter,RouterProvider } from "react-router-dom"
import Suxie from "./pages/suxie"
import NotFound from "./NotFound/NotFound"
import Tovar from "./pages/Tovar"

function App() {
 const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "brand", element: <Brand /> },
      { path: "dostavka", element: <Dostavka /> },
      { path: "catalog", element: <Catalog /> },
      { path: "suxie", element: <Suxie /> }, 
      { path: "tovar/:id", element: <Tovar /> },
      
      
    ],
  },
    {
    path: "*",
    element: <NotFound />,
  },
 
]);

  return <RouterProvider router={router} />;
}

export default App;