import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import useMediaQuery from '@/hooks/useMediaQuery';
import { MOBILE_BREAKPOINT } from '@/layouts/constants';

const LayoutContext = createContext(null);

/**
 * Provides sidebar open/close state for responsive layouts.
 */
export function LayoutProvider({ children }) {
  const isMobile = useMediaQuery(MOBILE_BREAKPOINT);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const openSidebar = useCallback(() => setMobileOpen(true), []);
  const closeSidebar = useCallback(() => setMobileOpen(false), []);
  const toggleSidebar = useCallback(() => setMobileOpen((prev) => !prev), []);
  const toggleCollapsed = useCallback(() => setCollapsed((prev) => !prev), []);

  const value = useMemo(
    () => ({
      isMobile,
      mobileOpen,
      collapsed,
      sidebarWidth: collapsed ? 72 : 260,
      openSidebar,
      closeSidebar,
      toggleSidebar,
      toggleCollapsed,
    }),
    [isMobile, mobileOpen, collapsed, openSidebar, closeSidebar, toggleSidebar, toggleCollapsed],
  );

  return <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>;
}

export function useLayout() {
  const context = useContext(LayoutContext);
  if (!context) {
    throw new Error('useLayout must be used within a LayoutProvider');
  }
  return context;
}

export default LayoutContext;
