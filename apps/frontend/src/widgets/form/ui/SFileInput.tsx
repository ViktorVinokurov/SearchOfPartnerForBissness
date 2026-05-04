import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Box, Typography } from '@mui/material';
import InsertDriveFileRoundedIcon from '@mui/icons-material/InsertDriveFileRounded';
import { TPropsFileInput } from '../types';

export const SFileInput = ({
  onChange,
  name,
  onBlur,
  value,
  label,
  error,
  helperText,
  accept = 'image/*',
  placeholder = 'Нажмите, чтобы выбрать файл',
  showPreview = true,
}: TPropsFileInput) => {
  const [localPreview, setLocalPreview] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  const externalPreview = useMemo(() => {
    if (typeof value === 'string') {
      return value;
    }
    return null;
  }, [value]);

  const isImageFile = value instanceof File && value.type.startsWith('image/');

  useEffect(() => {
    if (showPreview && value instanceof File && value.type.startsWith('image/')) {
      const objectUrl = URL.createObjectURL(value);
      setLocalPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }

    if (!externalPreview || !showPreview) {
      setLocalPreview(null);
    }
  }, [value, externalPreview, showPreview]);

  const previewSrc = showPreview ? localPreview ?? externalPreview ?? '' : '';
  const isDocumentMode = !showPreview;

  const handleOpenFileDialog = () => {
    photoInputRef.current?.click();
  };

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setLocalPreview(prev => {
        if (prev?.startsWith('blob:')) {
          URL.revokeObjectURL(prev);
        }
        return objectUrl;
      });
    }
    onChange?.(file);
  };

  return (
    <Box>
      {label ? (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {label}
        </Typography>
      ) : null}

      <Box
        onClick={handleOpenFileDialog}
        sx={{
          width: isDocumentMode ? '100%' : 120,
          minHeight: isDocumentMode ? 72 : 120,
          height: isDocumentMode ? 'auto' : 120,
          borderRadius: 2,
          border: '1px dashed',
          borderColor: error ? 'error.main' : 'divider',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: isDocumentMode ? 'flex-start' : 'center',
          cursor: 'pointer',
          px: isDocumentMode ? 1.5 : 0,
          py: isDocumentMode ? 1.25 : 0,
          gap: isDocumentMode ? 1.25 : 0,
          backgroundColor: error ? 'rgba(211,47,47,0.06)' : 'grey.50',
          backgroundImage: previewSrc ? `url(${previewSrc})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'border-color .2s ease, background-color .2s ease',
          '&:hover': {
            borderColor: error ? 'error.main' : 'primary.main',
            backgroundColor: error ? 'rgba(211,47,47,0.08)' : 'rgba(156,39,176,0.08)',
          },
        }}
      >
        {isDocumentMode && (
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: error ? 'rgba(211,47,47,0.12)' : 'rgba(156,39,176,0.12)',
              color: error ? 'error.main' : 'primary.main',
              flexShrink: 0,
            }}
          >
            <InsertDriveFileRoundedIcon fontSize="small" />
          </Box>
        )}
        {!previewSrc && (
          <Typography
            variant={isDocumentMode ? 'body2' : 'caption'}
            color="text.secondary"
            align={isDocumentMode ? 'left' : 'center'}
            sx={{
              px: isDocumentMode ? 0 : 1,
              fontWeight: isDocumentMode && value instanceof File ? 600 : 400,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: isDocumentMode ? 'nowrap' : 'normal',
              width: isDocumentMode ? '100%' : 'auto',
            }}
          >
            {value instanceof File && !isImageFile
              ? value.name
              : placeholder}
          </Typography>
        )}
      </Box>

      <input
        ref={photoInputRef}
        type="file"
        name={name}
        accept={accept}
        onBlur={onBlur}
        onChange={handlePhotoChange}
        style={{ display: 'none' }}
      />

      {helperText ? (
        <Typography
          variant="caption"
          color={error ? 'error.main' : 'text.secondary'}
          sx={{ mt: 1, display: 'block' }}
        >
          {helperText}
        </Typography>
      ) : null}
    </Box>
  );
};
