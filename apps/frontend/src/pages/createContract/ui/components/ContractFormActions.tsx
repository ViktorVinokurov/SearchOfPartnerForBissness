import { Button, Stack } from '@mui/material';

type ContractFormActionsProps = {
  isSubmitting: boolean;
  onReset: () => void;
};

export const ContractFormActions = ({
  isSubmitting,
  onReset,
}: ContractFormActionsProps) => {
  return (
    <Stack direction="row" spacing={1.5}>
      <Button
        type="submit"
        variant="contained"
        disabled={isSubmitting}
        sx={{
          px: 3,
          borderRadius: 999,
          background: 'linear-gradient(90deg, #9C27B0 0%, #DC004E 100%)',
          boxShadow: '0 10px 22px rgba(156,39,176,0.28)',
        }}
      >
        Опубликовать предложение
      </Button>
      <Button
        type="button"
        variant="outlined"
        disabled={isSubmitting}
        onClick={onReset}
        sx={{ borderRadius: 999, px: 2.5 }}
      >
        Очистить
      </Button>
    </Stack>
  );
};
