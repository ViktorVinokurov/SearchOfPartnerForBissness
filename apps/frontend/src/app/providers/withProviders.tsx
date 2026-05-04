import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from '@/shared/store';
import { theme } from '@/shared/config';
import { ConfirmProvider } from '@/widgets/Confirm';
import { SAlertProvider } from '@/widgets/SAlert';

interface WithProvidersProps {
  children: React.ReactNode;
}

/**
 * HOC для провайдеров приложения
 */
export const WithProviders = ({ children }: WithProvidersProps) => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <ConfirmProvider>
            <SAlertProvider>
              {children}
            </SAlertProvider>
          </ConfirmProvider>
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
};
