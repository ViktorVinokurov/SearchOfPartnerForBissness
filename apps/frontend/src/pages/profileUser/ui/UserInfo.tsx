import {
  EditRounded,
  AccountCircleOutlined,
  PersonOutlineRounded,
  MailOutlineRounded,
  PhoneIphoneRounded,
} from '@mui/icons-material';
import {
  Stack,
  Paper,
  Typography,
  IconButton,
  Box,
  Divider,
  TextField,
  InputAdornment,
  Button,
} from '@mui/material';
import { useProfile } from '../model/useProfile';

export const UserInfo = () => {
  const {
    register,
    errors,
    isEditing,
    handleEdit,
    onSubmit,
    isSubmitting,
    fullName,
    hasValidPhoto,
    photoSrc,
    handlePhotoBoxClick,
    handlePhotoSelect,
    formValues,
    user,
    handleCancel,
    photoInputRef,
  } = useProfile();
  return (
    <>
      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoSelect}
        style={{ display: 'none' }}
      />
      <Stack spacing={3}>
        <Paper
          sx={{
            p: { xs: 2.5, md: 4.5 },
            borderRadius: 5,
            border: '1px solid rgba(255,255,255,0.9)',
            height: '100%',
            position: 'relative',
            overflow: 'hidden',
            background: 'linear-gradient(180deg, #ffffff 0%, #f8f9fc 100%)',
            boxShadow: '0 24px 56px rgba(15, 23, 42, 0.10)',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: -160,
              right: -100,
              width: 320,
              height: 320,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(156,39,176,0.24) 0%, rgba(156,39,176,0) 72%)',
              pointerEvents: 'none',
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -180,
              left: -120,
              width: 360,
              height: 360,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(220,0,78,0.20) 0%, rgba(220,0,78,0) 75%)',
              pointerEvents: 'none',
            },
          }}
        >
          <Stack spacing={3.5} sx={{ position: 'relative', zIndex: 1 }}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              alignItems={{ xs: 'flex-start', sm: 'center' }}
              justifyContent="space-between"
              spacing={2}
            >
              <Stack spacing={0.5}>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  Мой профиль
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Основная информация о пользователе
                </Typography>
              </Stack>

              {!isEditing && (
                <IconButton
                  onClick={handleEdit}
                  sx={{
                    border: '1px solid #eceff3',
                    backgroundColor: '#fff',
                    boxShadow: '0 10px 22px rgba(15, 23, 42, 0.08)',
                    '&:hover': { backgroundColor: 'rgba(156,39,176,0.08)' },
                  }}
                >
                  <EditRounded />
                </IconButton>
              )}
            </Stack>

            {!isEditing ? (
              <Stack spacing={2.5}>
                <Box
                  sx={{
                    width: '100%',
                    height: { xs: 240, md: 280 },
                    borderRadius: 4,
                    border: '1px solid #eaeef2',
                    backgroundColor: '#f2f3f6',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {hasValidPhoto ? (
                    <Box
                      component="img"
                      src={typeof photoSrc === 'string' ? photoSrc : URL.createObjectURL(photoSrc)}
                      alt="Фото пользователя"
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                  ) : (
                    <Stack
                      sx={{
                        alignItems: 'center',
                        gap: 1.25,
                      }}
                    >
                      <AccountCircleOutlined
                        sx={{
                          fontSize: 110,
                          color: 'rgba(156, 39, 176, 0.48)',
                        }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        Фото не загружено
                      </Typography>
                    </Stack>
                  )}
                </Box>

                <Stack spacing={0.25}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {fullName || 'Не указано ФИО'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Личный профиль
                  </Typography>
                </Stack>

                <Stack
                  divider={<Divider flexItem />}
                  sx={{
                    borderTop: '1px solid #edf1f4',
                    borderBottom: '1px solid #edf1f4',
                  }}
                >
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    justifyContent="space-between"
                    spacing={0.5}
                    sx={{ py: 1.25 }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {formValues.email || 'Не указан'}
                    </Typography>
                  </Stack>

                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    justifyContent="space-between"
                    spacing={0.5}
                    sx={{ py: 1.25 }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      Телефон
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {formValues.phone || 'Не указан'}
                    </Typography>
                  </Stack>

                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    justifyContent="space-between"
                    spacing={0.5}
                    sx={{ py: 1.25 }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      Статус профиля
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 600, color: 'success.main' }}
                    >
                      Активный
                    </Typography>
                  </Stack>
                </Stack>
              </Stack>
            ) : (
              <Stack spacing={2.25}
              component="form"
              onSubmit={onSubmit}
              noValidate
              >
                <Stack
                  direction="column"
                  spacing={2.5}
                >
                  <Box
                    onClick={handlePhotoBoxClick}
                    sx={{
                      width: '100%',
                      height: { xs: 240, md: 280 },
                      borderRadius: 4,
                      border: '1px dashed #d5dde7',
                      backgroundColor: '#f7f9fc',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      transition:
                        'border-color .2s ease, background-color .2s ease',
                      '&:hover': {
                        borderColor: 'primary.main',
                        backgroundColor: '#f1f3f9',
                      },
                    }}
                  >
                    {hasValidPhoto ? (
                      <Box
                        component="img"
                        src={typeof photoSrc === 'string' ? photoSrc : URL.createObjectURL(photoSrc)}
                        alt="Фото пользователя"
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    ) : (
                      <Stack sx={{ alignItems: 'center', gap: 0.75 }}>
                        <AccountCircleOutlined
                          sx={{
                            fontSize: 72,
                            color: 'rgba(156, 39, 176, 0.5)',
                          }}
                        />
                        <Typography variant="caption" color="text.secondary">
                          Без фото
                        </Typography>
                        <Typography
                          variant="caption"
                          color="primary.main"
                          sx={{ fontWeight: 600 }}
                        >
                          Нажмите, чтобы выбрать фото
                        </Typography>
                      </Stack>
                    )}
                  </Box>

                  <Stack spacing={2} sx={{ flex: 1 }}>
                    <Stack direction="column" spacing={2}>
                      <TextField
                        fullWidth
                        label="Имя"
                        {...register('firstName')}
                        error={!!errors.firstName}
                        helperText={errors.firstName?.message}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <PersonOutlineRounded fontSize="small" />
                            </InputAdornment>
                          ),
                        }}
                      />
                      <TextField
                        fullWidth
                        label="Фамилия"
                        {...register('lastName')}
                        error={!!errors.lastName}
                        helperText={errors.lastName?.message}
                      />
                    </Stack>

                    <TextField
                      fullWidth
                      label="Отчество"
                      {...register('patronimic')}
                      error={!!errors.patronimic}
                      helperText={errors.patronimic?.message}
                    />

                    <Stack direction="column" spacing={2}>
                      <TextField
                        fullWidth
                        label="Email"
                        {...register('email')}
                        error={!!errors.email}
                        helperText={errors.email?.message}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <MailOutlineRounded fontSize="small" />
                            </InputAdornment>
                          ),
                        }}
                      />
                      <TextField
                        fullWidth
                        label="Телефон"
                        {...register('phone')}
                        error={!!errors.phone}
                        helperText={errors.phone?.message}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <PhoneIphoneRounded fontSize="small" />
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Stack>
                  </Stack>
                </Stack>

                <Stack direction="row" spacing={1.5}>
                  <Button
                    variant="contained"
                    type="submit"
                    disabled={isSubmitting}
                    sx={{
                      px: 3.5,
                      borderRadius: 999,
                      background:
                        'linear-gradient(90deg, #9C27B0 0%, #DC004E 100%)',
                      boxShadow: '0 12px 24px rgba(156,39,176,0.3)',
                    }}
                  >
                    Сохранить
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={handleCancel}
                    type="button"
                    sx={{ borderRadius: 999, px: 2.5 }}
                  >
                    Отмена
                  </Button>
                </Stack>
              </Stack>
            )}
          </Stack>
        </Paper>

        {!user && (
          <Paper
            sx={{
              p: 2,
              borderRadius: 3,
              border: '1px dashed',
              borderColor: 'divider',
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Данные пользователя не найдены. Заполните поля и авторизуйтесь,
              чтобы синхронизировать профиль.
            </Typography>
          </Paper>
        )}
      </Stack>
    </>
  );
};
