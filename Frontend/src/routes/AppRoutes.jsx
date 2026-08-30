import { Routes, Route } from 'react-router-dom';

import ProtectedRoute from './ProtectedRoute.jsx';
import RootRedirect from '../pages/RootRedirect.jsx';
import NotFound from '../pages/NotFound.jsx';

// Auth
import Login from '../pages/auth/Login.jsx';
import RegisterUser from '../pages/auth/RegisterUser.jsx';
import RegisterRestaurant from '../pages/auth/RegisterRestaurant.jsx';
import ForgotPassword from '../pages/auth/ForgotPassword.jsx';
import ResetPassword from '../pages/auth/ResetPassword.jsx';

// Layouts
import UserLayout from '../layouts/UserLayout.jsx';
import RestaurantLayout from '../layouts/RestaurantLayout.jsx';

// User pages
import Home from '../pages/user/Home.jsx';
import Restaurants from '../pages/user/Restaurants.jsx';
import RestaurantMenu from '../pages/user/RestaurantMenu.jsx';
import FoodListing from '../pages/user/FoodListing.jsx';
import FoodDetails from '../pages/user/FoodDetails.jsx';
import Cart from '../pages/user/Cart.jsx';
import Checkout from '../pages/user/Checkout.jsx';
import Orders from '../pages/user/Orders.jsx';
import OrderDetails from '../pages/user/OrderDetails.jsx';
import OrderTracking from '../pages/user/OrderTracking.jsx';
import Profile from '../pages/user/Profile.jsx';

// Restaurant pages
import DashboardHome from '../pages/restaurant/DashboardHome.jsx';
import RestaurantOrders from '../pages/restaurant/RestaurantOrders.jsx';
import RestaurantMenuManagement from '../pages/restaurant/RestaurantMenuManagement.jsx';
import RestaurantCategories from '../pages/restaurant/RestaurantCategories.jsx';
import RestaurantProfile from '../pages/restaurant/RestaurantProfile.jsx';
import RestaurantAnalytics from '../pages/restaurant/RestaurantAnalytics.jsx';
import RestaurantSettings from '../pages/restaurant/RestaurantSettings.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Root */}
      <Route path="/" element={<RootRedirect />} />

      {/* Auth (public) */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<RegisterUser />} />
      <Route path="/register/restaurant" element={<RegisterRestaurant />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Customer dashboard — USER only */}
      <Route
        path="/user"
        element={
          <ProtectedRoute allow={['USER']}>
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Home />} />
        <Route path="restaurants" element={<Restaurants />} />
        <Route path="restaurants/:id" element={<RestaurantMenu />} />
        <Route path="food" element={<FoodListing />} />
        <Route path="food/:id" element={<FoodDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="orders" element={<Orders />} />
        <Route path="orders/:id" element={<OrderDetails />} />
        <Route path="tracking/:id" element={<OrderTracking />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      {/* Restaurant dashboard — RESTAURANT only */}
      <Route
        path="/restaurant"
        element={
          <ProtectedRoute allow={['RESTAURANT']}>
            <RestaurantLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<DashboardHome />} />
        <Route path="orders" element={<RestaurantOrders />} />
        <Route path="menu" element={<RestaurantMenuManagement />} />
        <Route path="food" element={<RestaurantMenuManagement />} />
        <Route path="categories" element={<RestaurantCategories />} />
        <Route path="profile" element={<RestaurantProfile />} />
        <Route path="analytics" element={<RestaurantAnalytics />} />
        <Route path="settings" element={<RestaurantSettings />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
