import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import FoodDetails from "./pages/FoodDetails";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
const router=createBrowserRouter([
  {path:"/",element:<MainLayout/>,children:[
    {index:true,element:<Home/>},
    {path:"menu",element:<Menu/>},
    {path:"food/:id",element:<FoodDetails/>},
    {path:"cart",element:<Cart/>},
    {path:"login",element:<Login/>},
    {path:"register",element:<Register/>},
    {element:<ProtectedRoute/>,children:[{path:"orders",element:<Orders/>}]},
    {element:<ProtectedRoute admin/>,children:[{path:"admin",element:<Admin/>}]},
    {path:"*",element:<NotFound/>}
  ]}
]);
export default function App(){return <RouterProvider router={router}/>;}
