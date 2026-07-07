import { ROUTES } from './paths';
import { APP_NAME, APP_TAGLINE } from '@/data/app';

/**
 * Route metadata — titles, layout type, and access control.
 */
export const routeConfig = [
  {
    path: ROUTES.HOME,
    title: `${APP_NAME} — ${APP_TAGLINE}`,
    layout: 'landing',
    public: true,
  },
  {
    path: ROUTES.DASHBOARD,
    title: 'Dashboard',
    layout: 'main',
    protected: true,
  },
  {
    path: ROUTES.PLANNER,
    title: 'Trip Planner',
    layout: 'main',
    protected: true,
  },
  {
    path: ROUTES.TRIPS,
    title: 'My Trips',
    layout: 'main',
    protected: true,
  },
  {
    path: ROUTES.TRIP_DETAILS,
    title: 'Trip Details',
    layout: 'main',
    protected: true,
  },
  {
    path: ROUTES.DESTINATION,
    title: 'Destination',
    layout: 'main',
    protected: true,
  },
  {
    path: ROUTES.BUDGET,
    title: 'Budget Planner',
    layout: 'main',
    protected: true,
  },
  {
    path: ROUTES.WEATHER,
    title: 'Weather',
    layout: 'main',
    protected: true,
  },
  {
    path: ROUTES.FAVORITES,
    title: 'Favorite Places',
    layout: 'main',
    protected: true,
  },
  {
    path: ROUTES.SETTINGS,
    title: 'Settings',
    layout: 'main',
    protected: true,
  },
];

export { APP_NAME } from '@/data/app';

/**
 * Resolve document title from pathname.
 */
export const getPageTitle = (pathname) => {
  if (pathname === ROUTES.HOME) {
    return routeConfig[0].title;
  }

  const match = routeConfig.find((route) => {
    if (!route.path.includes(':')) {
      return route.path === pathname;
    }
    const pattern = route.path.replace(/:[^/]+/g, '[^/]+');
    return new RegExp(`^${pattern}$`).test(pathname);
  });

  return match ? `${match.title} | ${APP_NAME}` : `Page Not Found | ${APP_NAME}`;
};
