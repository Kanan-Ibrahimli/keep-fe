import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import App from './App.tsx';
import { AppThemeProvider } from './theme/ThemeProvider';
import { store } from './redux/store.ts';
import { hydrateToken } from './redux/authSlice';
import { getUserToken } from './lib/cookieService';

import './index.css';

const queryClient = new QueryClient();

const token = getUserToken();
store.dispatch(hydrateToken(token ?? null));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <Provider store={store}>
          <AppThemeProvider>
            <App />
          </AppThemeProvider>
        </Provider>
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>
);
