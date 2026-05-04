import { Paper, Box, Typography, Chip } from '@mui/material';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import ImageIcon from '@mui/icons-material/Image';
import DownloadIcon from '@mui/icons-material/Download';
import { KeyboardEvent, MouseEvent } from 'react';

const getDisplayName = (path: string) => {
  const normalized = path.split('?')[0].split('#')[0];
  return normalized.split('/').pop() || normalized;
};

const resolveDownloadUrl = (path: string) => {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  if (path.startsWith('/api/')) {
    return path;
  }
  if (path.startsWith('/uploads/')) {
    return `/api${path}`;
  }
  return path;
};

const getFileIcon = (name: string) => {
  const ext = getDisplayName(name).split('.').pop()?.toLowerCase();
  if (ext === 'pdf')
    return <PictureAsPdfIcon sx={{ color: 'error.main', fontSize: 28 }} />;
  if (['fig', 'png', 'jpg', 'svg'].includes(ext ?? ''))
    return <ImageIcon sx={{ color: 'primary.main', fontSize: 28 }} />;
  return <InsertDriveFileIcon sx={{ color: 'action.active', fontSize: 28 }} />;
};
const getFileExt = (name: string) =>
  getDisplayName(name).split('.').pop()?.toUpperCase() ?? 'FILE';

export const File = ({ name }: { name: string }) => {
  const fileName = getDisplayName(name);
  const fileUrl = resolveDownloadUrl(name);

  const handleDownload = (event?: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>) => {
    event?.preventDefault();
    event?.stopPropagation();

    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileName;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleDownload(event);
    }
  };

  return (
    <Paper
      component="div"
      role="button"
      tabIndex={0}
      aria-label={`Скачать файл ${fileName}`}
      onClick={e => handleDownload(e)}
      onKeyDown={handleKeyDown}
      elevation={0}
      sx={{
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        gap: 2,
        p: 1.5,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: 'grey.50',
        textDecoration: 'none',
        color: 'inherit',
        textAlign: 'left',
        cursor: 'pointer',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        outline: 'none',
        '&:hover': {
          borderColor: 'primary.main',
          bgcolor: 'grey.100',
          boxShadow: 1,
        },
        '&:focus-visible': {
          boxShadow: theme => `0 0 0 2px ${theme.palette.primary.main}40`,
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 40,
          height: 40,
          flexShrink: 0,
        }}
      >
        {getFileIcon(name)}
      </Box>
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography variant="body2" fontWeight={500} noWrap title={fileName}>
          {fileName}
        </Typography>
        <Chip
          label={getFileExt(name)}
          size="small"
          sx={{ mt: 0.5, height: 20, fontSize: '0.7rem' }}
          variant="outlined"
        />
      </Box>
      <Box
        component="span"
        aria-hidden
        sx={{
          flexShrink: 0,
          display: 'inline-flex',
          color: 'primary.main',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <DownloadIcon fontSize="small" />
      </Box>
    </Paper>
  );
};
