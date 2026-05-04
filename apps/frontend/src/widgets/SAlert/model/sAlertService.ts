import { AlertColor } from '@mui/material';

export type ShowSAlertHandler = (message: string, type?: AlertColor) => void;

let showSAlertHandler: ShowSAlertHandler | null = null;

export const registerSAlertHandler = (handler: ShowSAlertHandler | null) => {
  showSAlertHandler = handler;
};

export const showSAlert: ShowSAlertHandler = (message, type = 'info') => {
  if (!showSAlertHandler) {
    return;
  }

  showSAlertHandler(message, type);
};
