import { CircularProgress, Box } from '@mui/material';

/**
 * Компонент загрузки
 */
export const LoadingSpinner = () => {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="200px"
    >
      <CircularProgress />
    </Box>
  );
};

