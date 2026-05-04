import { Alert, AlertColor, Snackbar } from '@mui/material';

type SAlertProps = {
  open: boolean;
  message: string;
  type: AlertColor;
  onClose: () => void;
};

export const SAlert = ({ open, message, type, onClose }: SAlertProps) => {
  return (
    <Snackbar
      open={open}
      onClose={onClose}
      autoHideDuration={3000}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
    >
      <Alert onClose={onClose} severity={type} variant="filled" sx={{ width: '100%' }}>
        {message}
      </Alert>
    </Snackbar>
  );
};