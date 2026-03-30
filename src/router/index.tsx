import { createBrowserRouter, Navigate } from "react-router-dom";

import NotFound from "@/views/NotFound";
import Forbidden from "@/views/Forbidden";
import Login from "@/views/login";
import Home from "@/views/home";
import Layout from "@/layout";
import RequireAuth from "@/components/RequireAuth";
import User from "@/views/user";
import Dashboard from "@/views/dashboard";
import Dept from "@/views/dept";
import Role from "@/views/role";
import Menu from "@/views/menu";
import Post from "@/views/post";
import Profile from "@/views/profile";
import AuthLoader from "@/router/AuthLoader";
import RouteErrorBoundary from "@/router/RouteErrorBoundary";

const router = createBrowserRouter([
  {
    id: "layout",
    element: (
      <RequireAuth>
        <Layout />
      </RequireAuth>
    ),
    loader: AuthLoader,
    errorElement: <RouteErrorBoundary />,
    children: [
      { path: "/dashboard", element: <Dashboard /> },
      { path: "/userList", element: <User /> },
      { path: "/deptList", element: <Dept /> },
      { path: "/roleList", element: <Role /> },
      { path: "/menuList", element: <Menu /> },
      { path: "/postList", element: <Post /> },
      { path: "/home", element: <Home /> },
      { path: "/profile", element: <Profile /> },
    ],
  },

  { path: "/", element: <Navigate to="/home" />, errorElement: <RouteErrorBoundary /> },
  { path: "/login", element: <Login />, errorElement: <RouteErrorBoundary /> },
  { path: "/403", element: <Forbidden />, errorElement: <RouteErrorBoundary /> },
  { path: "*", element: <NotFound />, errorElement: <RouteErrorBoundary /> },
]);

export default router;
