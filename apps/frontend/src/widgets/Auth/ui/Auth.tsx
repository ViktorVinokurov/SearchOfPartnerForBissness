import { useEffect, useState } from 'react';
import { useAuth, useRegistration } from '@/features/auth/model';
import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Tab,
  Tabs,
  TextField,
  useTheme,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import styles from './Auth.module.css';
import { VisuallyHiddenInput } from '@/shared/ui';
import { CloudUpload } from '@mui/icons-material';

type TabValue = 'login' | 'register';

type AuthProps = {
  open: boolean;
  onClose: () => void;
  initialTab?: TabValue;
};

export const Auth = ({ open, onClose, initialTab = 'login' }: AuthProps) => {
  const theme = useTheme();
  const [tab, setTab] = useState<TabValue>(initialTab);
  const authModel = useAuth({ onSuccess: onClose });
  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    photoPreview,
    avatarName,
    handlePhotoChange,
  } = useRegistration({ onSuccess: onClose });
  const handleTabChange = (_: React.SyntheticEvent, value: TabValue) => {
    setTab(value);
  };

  useEffect(() => {
    if (open) {
      setTab(initialTab);
    }
  }, [open, initialTab]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      PaperProps={{ className: styles.dialogPaper }}
      BackdropProps={{ className: styles.dialogBackdrop }}
    >
      <DialogContent className={styles.glass}>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
          <IconButton size="small" onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Tabs
          value={tab}
          onChange={handleTabChange}
          className={styles.tabs}
          sx={{
            '& .MuiTabs-indicator': {
              backgroundColor: '#fff',
              height: 3,
              borderRadius: 2,
            },
            '& .MuiTab-root': { color: 'rgb(255, 255, 255)' },
            '& .Mui-selected': { color: '#ffffff !important' },
          }}
        >
          <Tab label="Вход" value="login" />
          <Tab label="Регистрация" value="register" />
        </Tabs>

        <Box
          className={`${styles.formWrap} ${tab !== 'login' ? styles.hidden : ''}`}
        >
          <form className={styles.form} onSubmit={authModel.handleSubmit}>
            <TextField
              className={styles.input}
              fullWidth
              label="Email или логин"
              type="text"
              value={authModel.login}
              onChange={e => authModel.setLogin(e.target.value)}
              required
              variant="outlined"
            />
            <TextField
              className={styles.input}
              fullWidth
              label="Пароль"
              type="password"
              value={authModel.password}
              onChange={e => authModel.setPassword(e.target.value)}
              required
              variant="outlined"
            />
            <Button
              type="submit"
              variant="contained"
              className={styles.submit}
              sx={{
                bgcolor: theme.palette.primary.main,
                '&:hover': { bgcolor: theme.palette.primary.dark },
              }}
            >
              Войти
            </Button>
          </form>
        </Box>

        <Box
          className={`${styles.formWrap} ${tab !== 'register' ? styles.hidden : ''}`}
        >
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                gap: 2,
              }}
            >
              {(avatarName || photoPreview) && (
                <Avatar src={photoPreview} sx={{ width: 100, height: 100 }}>
                  {avatarName}
                </Avatar>
              )}
              <Button
                component="label"
                variant="contained"
                tabIndex={-1}
                startIcon={<CloudUpload />}
                color={errors.photo ? 'error' : 'primary'}
              >
                загрузить фото
                <VisuallyHiddenInput
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                />
              </Button>
            </Box>
            <TextField
              className={styles.input}
              fullWidth
              label="Имя"
              {...register('firstName')}
              variant="outlined"
              error={Boolean(errors.firstName)}
              helperText={errors.firstName?.message}
            />
            <TextField
              className={styles.input}
              fullWidth
              label="Фамилия"
              {...register('lastName')}
              variant="outlined"
              error={Boolean(errors.lastName)}
              helperText={errors.lastName?.message}
            />
            <TextField
              className={styles.input}
              fullWidth
              label="Отчество"
              {...register('patronimic')}
              variant="outlined"
              error={Boolean(errors.patronimic)}
              helperText={errors.patronimic?.message}
            />
            <TextField
              className={styles.input}
              fullWidth
              label="Email"
              type="email"
              {...register('email')}
              variant="outlined"
              error={Boolean(errors.email)}
              helperText={errors.email?.message}
            />
            <TextField
              className={styles.input}
              fullWidth
              label="Логин"
              {...register('login')}
              variant="outlined"
              error={Boolean(errors.login)}
              helperText={errors.login?.message}
            />
            <TextField
              className={styles.input}
              fullWidth
              label="Телефон"
              {...register('phone')}
              variant="outlined"
              error={Boolean(errors.phone)}
              helperText={errors.phone?.message}
            />
            <TextField
              className={styles.input}
              fullWidth
              label="Пароль"
              type="password"
              {...register('password')}
              variant="outlined"
              error={Boolean(errors.password)}
              helperText={errors.password?.message}
            />
            <TextField
              className={styles.input}
              fullWidth
              label="Повторите пароль"
              type="password"
              {...register('confirmPassword')}
              variant="outlined"
              error={Boolean(errors.confirmPassword)}
              helperText={errors.confirmPassword?.message}
            />
            <Button
              type="submit"
              variant="contained"
              className={styles.submit}
              disabled={isSubmitting}
              sx={{
                bgcolor: theme.palette.primary.main,
                '&:hover': { bgcolor: theme.palette.primary.dark },
              }}
            >
              Зарегистрироваться
            </Button>
          </form>
        </Box>
      </DialogContent>
    </Dialog>
  );
};
