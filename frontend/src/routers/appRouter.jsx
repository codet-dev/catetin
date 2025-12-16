import { createBrowserRouter } from "react-router-dom";

import LandingLayout from "../layouts/LandingLayout";
import Home from "../pages/Landing/Home";
import Pricing from "../pages/Landing/Pricing";

import UserLayout from "../layouts/UserLayout";
import UserHome from "../pages/user/UserHome";
import UserHistory from "../pages/user/UserHistory";
import UserNewNote from "../pages/user/UserNewNote";
import UserQuickNote from "../pages/user/UserQuickNote";
import UserNote from "../pages/user/UserNote";
import UserSearch from "../pages/user/UserSearch";
import ErrorPage from "../pages/ErrorPage";
import LoaderFirst from "../components/LoaderFirst";
import Loader from "../components/Loader";
import Login from "../pages/Landing/Login";
import Signup from "../pages/Landing/Signup";

export const appRouter = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage />,
    element: <LandingLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/pricing", element: <Pricing /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
    ],
  },
  {
    path: "/",
    element: <UserLayout />,
    children: [
      { path: "/user", element: <UserHome /> },
      { path: "/history", element: <UserHistory /> },
      { path: "/search", element: <UserSearch /> },
      { path: "/newnote", element: <UserNewNote /> },
      { path: "/quicknote", element: <UserQuickNote /> },
      { path: "/note", element: <UserNote /> },
    ],
  },
  {
    path: "/loader",
    element: <Loader />,
  },
  {
    path: "/loader-first",
    element: <LoaderFirst />,
  },
]);
