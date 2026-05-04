import {
  Box,
  Typography,
  Button,
  Container,
  Stack,
  useTheme,
  alpha,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { lazy, Suspense, useRef, useEffect, useState } from 'react';
import styles from './home.module.css';
import axios from 'axios';
const LazyVideoPlayer = lazy(async () => {
  const { VideoPlayer } = await import('@/shared/ui/VideoPlayer');
  return { default: VideoPlayer };
});

const LazyHomeSections = lazy(() => import('./HomeSections'));

/**
 * Главная страница приложения
 */
export const HomePage = () => {
  const theme = useTheme();
  const heroRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    axios.get('/api/health').then(res => {
      console.log(res.data);
    });
  }, []);
  // Параллакс эффект для Hero секции
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Параллакс значения для Hero секции
  const heroParallax = scrollY * 0.5;
  const heroContentParallax = scrollY * 0.3;
  const heroImageParallax = scrollY * 0.7;

  return (
    <Box>
      {/* Hero Section */}
      <Box
        ref={heroRef}
        className={styles.heroSection}
        sx={{
          transform: `translateY(${heroParallax}px)`,
          transition: 'transform 0.1s ease-out',
        }}
      >
        <Container maxWidth="lg">
          <Grid
            container
            spacing={4}
            alignItems="center"
            sx={{ minHeight: '600px', position: 'relative', zIndex: 1 }}
          >
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                ref={heroContentRef}
                sx={{
                  transform: `translateY(${heroContentParallax}px)`,
                  transition: 'transform 0.1s ease-out, opacity 0.6s ease-out',
                  opacity: scrollY < 300 ? 1 : Math.max(0, 1 - scrollY / 600),
                }}
              >
                <Typography
                  variant="h1"
                  className="fadeInUp"
                  sx={{
                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                    fontWeight: 700,
                    color: '#fff',
                    mb: 3,
                    lineHeight: 1.2,
                  }}
                >
                  Поиск партнёров для вашего бизнеса
                </Typography>
                <Typography
                  variant="h5"
                  className="fadeInUp"
                  style={{ animationDelay: '0.2s' }}
                  sx={{
                    color: alpha('#fff', 0.9),
                    mb: 4,
                    fontSize: { xs: '1.1rem', md: '1.25rem' },
                    lineHeight: 1.6,
                  }}
                >
                  Находите надёжных партнёров, расширяйте бизнес-сеть и
                  создавайте успешные деловые отношения с помощью нашей
                  платформы
                </Typography>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={2}
                  className="fadeInUp"
                  style={{ animationDelay: '0.4s' }}
                >
                  <Button
                    variant="contained"
                    size="large"
                    sx={{
                      backgroundColor: theme.palette.primary.main,
                      color: '#fff',
                      px: 4,
                      py: 1.5,
                      fontSize: '1.1rem',
                      textTransform: 'none',
                      borderRadius: 2,
                      '&:hover': {
                        backgroundColor: theme.palette.primary.dark,
                      },
                    }}
                  >
                    Найти партнёра
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    sx={{
                      borderColor: '#fff',
                      color: '#fff',
                      px: 4,
                      py: 1.5,
                      fontSize: '1.1rem',
                      textTransform: 'none',
                      borderRadius: 2,
                      '&:hover': {
                        borderColor: '#fff',
                        backgroundColor: alpha('#fff', 0.1),
                      },
                    }}
                  >
                    Как это работает
                  </Button>
                </Stack>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: '100%',
                }}
              >
                <Box
                  ref={heroImageRef}
                  sx={{
                    width: '100%',
                    maxWidth: 500,
                    height: 400,
                    transform: `translateY(${heroImageParallax}px)`,
                    transition: 'transform 0.1s ease-out',
                  }}
                  className="fadeInRight"
                  style={{ animationDelay: '0.3s' }}
                >
                  <Suspense
                    fallback={
                      <Box
                        sx={{
                          width: '100%',
                          height: '100%',
                          borderRadius: 4,
                          backgroundColor: alpha('#fff', 0.1),
                        }}
                      />
                    }
                  >
                    <LazyVideoPlayer
                      autoPlay={true}
                      loop={true}
                      muted={true}
                    />
                  </Suspense>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Suspense fallback={<Box sx={{ py: 8 }} />}>
        <LazyHomeSections />
      </Suspense>
    </Box>
  );
};
