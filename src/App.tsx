import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./shop/pages/auth/Login";
import Register from "./shop/pages/auth/Register";
import Home from "./shop/pages/home/Home";
import ProductDetail from "./shop/pages/product/ProductDetail";
import NewArrivals from "./shop/pages/new-arrivals/NewArrivals";
import Collections from "./shop/pages/collections/Collections";
import Deals from "./shop/pages/deals/Deals";
import Cart from "./shop/pages/cart/Cart";
import Checkout from "./shop/pages/checkout/Checkout";

import Dashboard from "./admin/pages/dashboard/Dashboard";
import Categories from "./admin/pages/categories/Categories";
import Products from "./admin/pages/products/Products";
import Orders from "./admin/pages/orders/Orders";

import Users from "./admin/pages/users/Users";
import Roles from "./admin/pages/roles/Roles";
import Permissions from "./admin/pages/permissions/Permissions";
import Slides from "./admin/pages/slides/Slides";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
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

          <Route
            path="/product/:id"
            element={<ProductDetail />}
          />

          <Route
            path="/new-arrivals"
            element={<NewArrivals />}
          />

          <Route
            path="/collections"
            element={<Collections />}
          />

          <Route
            path="/deals"
            element={<Deals />}
          />

          <Route
            path="/cart"
            element={<Cart />}
          />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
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
          path="/admin/products"
          element={
            <AdminRoute>
              <Products />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/orders"
          element={
            <AdminRoute>
              <Orders />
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

        <Route
          path="/admin/slides"
          element={
            <AdminRoute>
              <Slides />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
    </CartProvider>
  );
}

export default App;