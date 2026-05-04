import { ButtonProps } from '@mui/material';
import { ReactNode } from 'react';

export type ConfirmOptions = {
  title?: ReactNode;
  message?: ReactNode;
  confirmText?: string;
  cancelText?: string;
  confirmColor?: ButtonProps['color'];
};

export type ConfirmHandler = (options?: ConfirmOptions | ReactNode) => Promise<boolean>;

let confirmHandler: ConfirmHandler | null = null;

export const registerConfirmHandler = (handler: ConfirmHandler | null) => {
  confirmHandler = handler;
};

export const confirm: ConfirmHandler = async options => {
  if (!confirmHandler) {
    throw new Error('confirm is not initialized. Wrap app with ConfirmProvider.');
  }

  return confirmHandler(options);
};
