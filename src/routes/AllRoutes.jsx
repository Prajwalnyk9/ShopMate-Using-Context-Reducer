import {
  createBrowserRouter,
  createRoutesFromElements,
  Outlet,
  Route,
  RouterProvider,
} from "react-router-dom";
import { Cart, Home } from "../pages";
import { Header } from "../components";

const AppLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<AppLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/cart" element={<Cart />} />
    </Route>
  )
);

const AllRoutes = () => <RouterProvider router={router} />;

export default AllRoutes;
