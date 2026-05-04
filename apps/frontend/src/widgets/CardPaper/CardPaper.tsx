import { Paper, SxProps, Theme } from '@mui/material';
import type { ReactNode } from 'react';

interface CardPaperProps {
  children?: ReactNode;
  sx?: SxProps<Theme>
}

export const CardPaper = ({ sx, children }: CardPaperProps) => {
  return (
    <Paper
      elevation={0}
      sx={{
        ...sx,
        px: 3,
        py: 2,
        height: '100%',
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.paper',
      }}
    >
      {children}
    </Paper>
  );
};
