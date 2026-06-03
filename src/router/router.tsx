import { createBrowserRouter } from "react-router";
import { ROUTES } from "./routes";
import MainLayout from "../layouts/MainLayout/MainLayout";
import CustomersPage from "../pages/CustomersPage";
import MoviesPage from "../pages/MoviesPage";
import TicketsPage from "../pages/TicketsPage";

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <MainLayout />,
    children: [
      { path: ROUTES.CUSTOMERS, element: <CustomersPage /> },
      { path: ROUTES.MOVIES, element: <MoviesPage /> },
      { path: ROUTES.TICKETS, element: <TicketsPage /> },
    ],
  },
]);
