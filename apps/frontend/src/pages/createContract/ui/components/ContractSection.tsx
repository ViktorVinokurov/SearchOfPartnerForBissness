import { Box, Stack, Typography } from '@mui/material';

type ContractSectionProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
};

export const ContractSection = ({
  title,
  description,
  children,
}: ContractSectionProps) => {
  return (
    <Box
      sx={{
        p: { xs: 2, md: 2.5 },
        borderRadius: 3,
        border: '1px solid #eceff3',
        backgroundColor: '#fff',
      }}
    >
      <Stack spacing={2}>
        <Stack spacing={0.5}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            {title}
          </Typography>
          {description ? (
            <Typography variant="body2" color="text.secondary">
              {description}
            </Typography>
          ) : null}
        </Stack>
        {children}
      </Stack>
    </Box>
  );
};
