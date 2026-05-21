import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./shop/pages/auth/Login";
import Register from "./shop/pages/auth/Register";
import Home from "./shop/pages/home/Home";

import Dashboard from "./admin/pages/dashboard/Dashboard";
import Categories from "./admin/pages/categories/Categories";

import Users from "./admin/pages/users/Users";
import Roles from "./admin/pages/roles/Roles";
import Permissions from "./admin/pages/permissions/Permissions";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* REDIRECT */}
        <Route
          path="/"
          element={
            <Navigate to="/shop" />
          }
        />

        {/* AUTH */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* SHOP - ✅ FIXED: Removed ProtectedRoute wrapper so guests can see it */}
        <Route
          path="/shop"
          element={<Home />}
        />

        {/* ADMIN */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <Dashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/categories"
          element={
            <AdminRoute>
              <Categories />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <AdminRoute>
              <Users />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/roles"
          element={
            <AdminRoute>
              <Roles />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/permissions"
          element={
            <AdminRoute>
              <Permissions />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;