import { HomeRounded, SearchOffRounded } from '@mui/icons-material';
import { Box, Button, Container, Paper, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { ROUTES } from '@/shared/config';

export const NotFoundPage = () => {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 5 },
          borderRadius: 5,
          border: '1px solid rgba(156,39,176,0.2)',
          background:
            'radial-gradient(circle at top right, rgba(156,39,176,0.16), transparent 40%), #fff',
          boxShadow: '0 20px 46px rgba(15, 23, 42, 0.08)',
          textAlign: 'center',
        }}
      >
        <Stack spacing={2.25} alignItems="center">
          <Box
            sx={{
              width: 82,
              height: 82,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              color: 'primary.main',
              backgroundColor: 'rgba(156,39,176,0.12)',
            }}
          >
            <SearchOffRounded sx={{ fontSize: 42 }} />
          </Box>

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '3rem', md: '4rem' },
              fontWeight: 800,
              lineHeight: 1,
              color: 'primary.main',
            }}
          >
            404
          </Typography>

          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Страница не найдена
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 520, lineHeight: 1.7 }}
          >
            Похоже, вы перешли по несуществующему адресу. Проверьте ссылку или
            вернитесь на главную страницу.
          </Typography>

          <Button
            component={RouterLink}
            to={ROUTES.HOME}
            variant="contained"
            size="large"
            startIcon={<HomeRounded />}
            sx={{
              mt: 1,
              px: 4,
              borderRadius: 999,
              background: 'linear-gradient(90deg, #9C27B0 0%, #DC004E 100%)',
              boxShadow: '0 12px 24px rgba(156,39,176,0.28)',
            }}
          >
            На главную
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
};
