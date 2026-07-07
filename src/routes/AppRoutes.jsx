/**
 * Application route definitions with nested layouts and route guards.
 */
import { Routes, Route } from 'react-router-dom';
import { ROUTES } from './paths';
import ProtectedRoute from './ProtectedRoute';
import { LandingLayout, MainLayout } from '@/layouts';

import LandingPage from '@/pages/LandingPage';
import DashboardPage from '@/pages/DashboardPage';
import TripPlannerPage from '@/pages/TripPlannerPage';
import MyTripsPage from '@/pages/MyTripsPage';
import TripDetailsPage from '@/pages/TripDetailsPage';
import DestinationDetailsPage from '@/pages/DestinationDetailsPage';
import BudgetPlannerPage from '@/pages/BudgetPlannerPage';
import WeatherPage from '@/pages/WeatherPage';
import FavoritesPage from '@/pages/FavoritesPage';
import SettingsPage from '@/pages/SettingsPage';
import NotFoundPage from '@/pages/NotFoundPage';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route element={<LandingLayout />}>
        <Route index element={<LandingPage />} />
      </Route>

      {/* Authenticated app routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
          <Route path={ROUTES.PLANNER} element={<TripPlannerPage />} />
          <Route path={ROUTES.TRIPS} element={<MyTripsPage />} />
          <Route path={ROUTES.TRIP_DETAILS} element={<TripDetailsPage />} />
          <Route path={ROUTES.DESTINATION} element={<DestinationDetailsPage />} />
          <Route path={ROUTES.BUDGET} element={<BudgetPlannerPage />} />
          <Route path={ROUTES.WEATHER} element={<WeatherPage />} />
          <Route path={ROUTES.FAVORITES} element={<FavoritesPage />} />
          <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
        </Route>
      </Route>

      {/* 404 catch-all */}
      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
    </Routes>
  );
}
