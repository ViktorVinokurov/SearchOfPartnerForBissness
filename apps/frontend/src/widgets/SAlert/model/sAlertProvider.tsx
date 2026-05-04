import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AlertColor } from '@mui/material';
import { SAlert } from '../ui/SAlert';
import { registerSAlertHandler } from './sAlertService';

type SAlertContextValue = {
  showSAlert: (message: string, type?: AlertColor) => void;
};

type SAlertState = {
  open: boolean;
  message: string;
  type: AlertColor;
};

const initialState: SAlertState = {
  open: false,
  message: '',
  type: 'info',
};

const SAlertContext = createContext<SAlertContextValue | null>(null);

type SAlertProviderProps = {
  children: ReactNode;
};

export const SAlertProvider = ({ children }: SAlertProviderProps) => {
  const [state, setState] = useState<SAlertState>(initialState);

  const showSAlert = useCallback((message: string, type: AlertColor = 'info') => {
    setState({
      open: true,
      message,
      type,
    });
  }, []);

  const handleClose = useCallback(() => {
    setState(prev => ({
      ...prev,
      open: false,
    }));
  }, []);

  const contextValue = useMemo<SAlertContextValue>(
    () => ({
      showSAlert,
    }),
    [showSAlert],
  );

  useEffect(() => {
    registerSAlertHandler(showSAlert);

    return () => {
      registerSAlertHandler(null);
    };
  }, [showSAlert]);

  return (
    <SAlertContext.Provider value={contextValue}>
      {children}
      <SAlert
        open={state.open}
        message={state.message}
        type={state.type}
        onClose={handleClose}
      />
    </SAlertContext.Provider>
  );
};

export const useSAlert = () => {
  const context = useContext(SAlertContext);
  if (!context) {
    throw new Error('useSAlert must be used inside SAlertProvider');
  }
  return context;
};
