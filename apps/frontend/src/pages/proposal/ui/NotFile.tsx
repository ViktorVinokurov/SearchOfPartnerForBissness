import { Box, Typography } from '@mui/material';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';

export const NotFile = () => {
  return (
    <Box
      sx={{
        py: 3,
        px: 2,
        textAlign: 'center',
        borderRadius: 2,
        border: '1px dashed',
        borderColor: 'divider',
        bgcolor: 'grey.50',
      }}
    >
      <InsertDriveFileIcon
        sx={{ fontSize: 40, color: 'action.disabled', mb: 1 }}
      />
      <Typography variant="body2" color="text.secondary">
        Нет прикреплённых файлов
      </Typography>
    </Box>
  );
};
