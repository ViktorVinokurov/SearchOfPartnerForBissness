import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Typography, alpha, useTheme } from '@mui/material';
import { ConfirmOptions } from '../model/confirmService';
import styles from './ConfirmDialog.module.css';

type ConfirmDialogProps = Required<ConfirmOptions> & {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export const ConfirmDialog = ({
  open,
  title,
  message,
  confirmText,
  cancelText,
  confirmColor,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) => {
  const theme = useTheme();
  const accentPalette =
    confirmColor === 'error'
      ? theme.palette.error
      : confirmColor === 'success'
        ? theme.palette.success
        : confirmColor === 'warning'
          ? theme.palette.warning
          : theme.palette.primary;
  const accentColor = accentPalette.main;

  return (
    <Dialog
      open={open}
      onClose={onCancel}
      fullWidth
      maxWidth="xs"
      PaperProps={{ className: styles.dialogPaper }}
      BackdropProps={{ className: styles.dialogBackdrop }}
    >
      <DialogTitle
        sx={{
          px: 3,
          pt: 3,
          pb: 2,
          background: `linear-gradient(135deg, ${alpha(accentColor, 0.16)} 0%, ${alpha(accentPalette.light, 0.08)} 100%)`,
        }}
      >
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              width: 52,
              height: 52,
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: accentColor,
              background: `linear-gradient(135deg, ${alpha(accentColor, 0.18)} 0%, ${alpha(theme.palette.common.white, 0.7)} 100%)`,
              boxShadow: `0 10px 24px ${alpha(accentColor, 0.2)}`,
            }}
          >
            <WarningAmberRoundedIcon />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              {title}
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary' }}>
              Подтвердите выполнение действия
            </Typography>
          </Box>
        </Stack>
      </DialogTitle>
      <DialogContent sx={{ px: 3, pt: '24px !important', pb: 1 }}>
        <Box
          sx={{
            borderRadius: 3,
            px: 2,
            py: 1.75,
            backgroundColor: alpha(accentColor, 0.04),
            border: `1px solid ${alpha(accentColor, 0.08)}`,
            color: 'text.secondary',
            lineHeight: 1.7,
          }}
        >
          {typeof message === 'string' ? (
            <Typography variant="body1">{message}</Typography>
          ) : (
            message
          )}
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3, pt: 1.5, gap: 1 }}>
        <Button
          onClick={onCancel}
          color="inherit"
          variant="outlined"
          sx={{
            minWidth: 120,
            borderColor: alpha(theme.palette.text.primary, 0.12),
            backgroundColor: alpha(theme.palette.common.white, 0.72),
            '&:hover': {
              borderColor: alpha(theme.palette.text.primary, 0.2),
              backgroundColor: alpha(accentColor, 0.03),
            },
          }}
        >
          {cancelText}
        </Button>
        <Button
          onClick={onConfirm}
          color={confirmColor}
          variant="contained"
          autoFocus
          sx={{
            minWidth: 132,
            fontWeight: 700,
            boxShadow: `0 12px 26px ${alpha(accentColor, 0.28)}`,
            background: `linear-gradient(135deg, ${accentColor} 0%, ${accentPalette.dark} 100%)`,
            '&:hover': {
              boxShadow: `0 16px 30px ${alpha(accentColor, 0.32)}`,
              background: `linear-gradient(135deg, ${accentPalette.dark} 0%, ${accentColor} 100%)`,
            },
          }}
        >
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
