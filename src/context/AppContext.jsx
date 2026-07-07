import { createContext, useContext } from 'react';

/**
 * App-level context for providers that don't belong in Redux.
 * Theme is managed via Redux themeSlice — this context is for future extensions.
 */
const AppContext = createContext(null);

export const AppProvider = ({ children, value = {} }) => (
  <AppContext.Provider value={value}>{children}</AppContext.Provider>
);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    return {};
  }
  return context;
};

export default AppContext;
