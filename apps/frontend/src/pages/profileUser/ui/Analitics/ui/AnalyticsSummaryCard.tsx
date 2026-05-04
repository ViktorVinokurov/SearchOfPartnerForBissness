import { Box, Paper, Stack, Typography } from '@mui/material';
import { ReactNode } from 'react';

type AnalyticsSummaryCardProps = {
  title: string;
  value: number;
  icon: ReactNode;
  iconBgColor: string;
  iconColor: string;
};

export const AnalyticsSummaryCard = ({
  title,
  value,
  icon,
  iconBgColor,
  iconColor,
}: AnalyticsSummaryCardProps) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        borderRadius: 3,
        border: '1px solid',
        borderColor: '#e7eaf0',
        backgroundColor: '#f9fafc',
        boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.6)',
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="caption" color="text.secondary">
          {title}
        </Typography>
        <Box
          sx={{
            width: 28,
            height: 28,
            borderRadius: 2,
            bgcolor: iconBgColor,
            color: iconColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {icon}
        </Box>
      </Stack>
      <Typography variant="h5" sx={{ fontWeight: 700, mt: 0.5, lineHeight: 1 }}>
        {value}
      </Typography>
    </Paper>
  );
};
