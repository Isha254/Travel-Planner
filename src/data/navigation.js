/**
 * Application navigation configuration.
 * Used by Navbar, Sidebar, and route guards.
 */
export const NAV_ITEMS = [
  { label: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
  { label: 'Trip Planner', path: '/planner', icon: 'planner' },
  { label: 'My Trips', path: '/trips', icon: 'trips' },
  { label: 'Budget', path: '/budget', icon: 'budget' },
  { label: 'Weather', path: '/weather', icon: 'weather' },
  { label: 'Favorites', path: '/favorites', icon: 'favorites' },
  { label: 'Settings', path: '/settings', icon: 'settings' },
];

export const FOOTER_LINKS = {
  product: [
    { label: 'Destinations', path: '/#destinations' },
    { label: 'Trip Planner', path: '/planner' },
    { label: 'Budget Tracker', path: '/budget' },
  ],
  company: [
    { label: 'About', path: '/#about' },
    { label: 'Contact', path: '/#contact' },
    { label: 'Privacy', path: '/#contact' },
  ],
};
