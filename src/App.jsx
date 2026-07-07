import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from '@/redux/store';
import StoreProvider from '@/redux/StoreProvider';
import { AppThemeProvider, ToastProvider, LayoutProvider } from '@/context';
import CurrencySync from '@/components/common/CurrencySync';
import { AppRoutes, ScrollToTop } from '@/routes';

/**
 * Travel Planner — Root Application Component
 */
export default function App() {
  return (
    <Provider store={store}>
      <StoreProvider>
        <AppThemeProvider>
          <CurrencySync />
          <ToastProvider>
            <BrowserRouter>
              <LayoutProvider>
                <ScrollToTop />
                <AppRoutes />
              </LayoutProvider>
            </BrowserRouter>
          </ToastProvider>
        </AppThemeProvider>
      </StoreProvider>
    </Provider>
  );
}
