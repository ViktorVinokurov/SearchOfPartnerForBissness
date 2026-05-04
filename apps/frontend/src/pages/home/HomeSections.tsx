import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Container,
  Stack,
  useTheme,
  alpha,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import {
  Handshake,
  Business,
  People,
  Search,
  ConnectWithoutContact,
  Group,
  CheckCircle,
  ArrowForward,
} from '@mui/icons-material';
import { useScrollAnimation } from '@/shared/lib/hooks';
import styles from './home.module.css';

const services = [
  {
    icon: <Search sx={{ fontSize: 50 }} />,
    title: 'Поиск партнёров',
    description: 'Эффективный поиск надёжных партнёров для вашего бизнеса',
  },
  {
    icon: <Handshake sx={{ fontSize: 50 }} />,
    title: 'Партнёрские связи',
    description: 'Установление взаимовыгодных деловых отношений',
  },
  {
    icon: <Business sx={{ fontSize: 50 }} />,
    title: 'Бизнес-сеть',
    description: 'Расширение сети контактов и деловых связей',
  },
  {
    icon: <People sx={{ fontSize: 50 }} />,
    title: 'Сообщество',
    description: 'Присоединяйтесь к активному бизнес-сообществу',
  },
  {
    icon: <ConnectWithoutContact sx={{ fontSize: 50 }} />,
    title: 'Виртуальные встречи',
    description: 'Организация онлайн-встреч и переговоров',
  },
  {
    icon: <Group sx={{ fontSize: 50 }} />,
    title: 'Команда экспертов',
    description: 'Профессиональная поддержка в поиске партнёров',
  },
];

const features = [
  'Тысячи проверенных партнёров',
  'Умный поиск по критериям',
  'Безопасные сделки',
  'Проверка репутации',
  'Персональный подбор',
  'Быстрое установление контактов',
];

const HomeSections = () => {
  const theme = useTheme();
  const servicesAnimation = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
    triggerOnce: true,
  });
  const featuresAnimation = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
    triggerOnce: true,
  });
  const ctaAnimation = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <>
      <Box
        id="services"
        ref={servicesAnimation.ref}
        sx={{
          py: 8,
          backgroundColor: '#f8f9fa',
          opacity: servicesAnimation.isVisible ? 1 : 0,
          transform: servicesAnimation.isVisible
            ? 'translateY(0)'
            : 'translateY(50px)',
          transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                mb: 2,
                color: theme.palette.primary.main,
              }}
            >
              Наши возможности
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#666',
                maxWidth: 600,
                mx: 'auto',
              }}
            >
              Всё необходимое для успешного поиска и установления партнёрских
              отношений
            </Typography>
          </Box>
          <Grid container spacing={4}>
            {services.map((service, index) => (
              <Grid key={index} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card
                  className="fadeInUp"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  sx={{
                    height: '100%',
                    textAlign: 'center',
                    p: 3,
                    transition: 'transform 0.3s, box-shadow 0.3s',
                    '&:hover': {
                      transform: 'translateY(-8px) scale(1.02)',
                      boxShadow: 6,
                    },
                  }}
                >
                  <CardContent>
                    <Box
                      sx={{
                        color: theme.palette.primary.main,
                        mb: 2,
                        display: 'flex',
                        justifyContent: 'center',
                        transition: 'transform 0.3s',
                        '&:hover': {
                          transform: 'scale(1.1) rotate(5deg)',
                        },
                      }}
                    >
                      {service.icon}
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                      {service.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {service.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box
        id="features"
        ref={featuresAnimation.ref}
        sx={{
          py: 8,
          opacity: featuresAnimation.isVisible ? 1 : 0,
          transform: featuresAnimation.isVisible
            ? 'translateY(0)'
            : 'translateY(50px)',
          transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                variant="h2"
                className={styles.fadeInLeft}
                sx={{
                  fontWeight: 700,
                  mb: 3,
                  color: theme.palette.primary.main,
                }}
              >
                Почему выбирают нашу платформу
              </Typography>
              <Typography
                variant="body1"
                className={styles.fadeInLeft}
                style={{ animationDelay: '0.2s' }}
                sx={{
                  color: '#666',
                  mb: 4,
                  fontSize: '1.1rem',
                  lineHeight: 1.8,
                }}
              >
                Мы создали удобную и надёжную платформу для поиска деловых
                партнёров. Наша система помогает бизнесу находить идеальных
                партнёров, проверять их репутацию и устанавливать долгосрочные
                взаимовыгодные отношения.
              </Typography>
              <Stack spacing={2}>
                {features.map((feature, index) => (
                  <Box
                    key={index}
                    className="fadeInLeft"
                    style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      transition: 'transform 0.3s',
                      '&:hover': {
                        transform: 'translateX(10px)',
                      },
                    }}
                  >
                    <CheckCircle sx={{ color: theme.palette.primary.main }} />
                    <Typography variant="h6" sx={{ fontWeight: 500 }}>
                      {feature}
                    </Typography>
                  </Box>
                ))}
              </Stack>
              <Button
                variant="contained"
                endIcon={<ArrowForward />}
                className={styles.fadeInLeft}
                style={{ animationDelay: '0.9s' }}
                sx={{
                  mt: 4,
                  backgroundColor: theme.palette.primary.main,
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  textTransform: 'none',
                  borderRadius: 2,
                  transition: 'transform 0.3s',
                  '&:hover': {
                    backgroundColor: theme.palette.primary.dark,
                    transform: 'translateX(5px)',
                  },
                }}
              >
                Узнать больше
              </Button>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                className={styles.fadeInRight}
                style={{ animationDelay: '0.2s' }}
                sx={{
                  width: '100%',
                  height: 400,
                  backgroundColor: alpha(theme.palette.primary.main, 0.1),
                  borderRadius: 4,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'transform 0.3s',
                  '&:hover': {
                    transform: 'scale(1.05)',
                  },
                }}
              >
                <Typography
                  variant="h5"
                  sx={{ color: theme.palette.primary.main }}
                >
                  Сеть деловых партнёров
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box
        id="contact"
        ref={ctaAnimation.ref}
        sx={{
          py: 8,
          backgroundColor: theme.palette.primary.main,
          color: '#fff',
          opacity: ctaAnimation.isVisible ? 1 : 0,
          transform: ctaAnimation.isVisible
            ? 'translateY(0) scale(1)'
            : 'translateY(50px) scale(0.95)',
          transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center' }}>
            <Typography
              variant="h2"
              className={styles.fadeInUp}
              sx={{
                fontWeight: 700,
                mb: 3,
                color: '#fff',
              }}
            >
              Готовы найти партнёра?
            </Typography>
            <Typography
              variant="h6"
              className={styles.fadeInUp}
              style={{ animationDelay: '0.2s' }}
              sx={{
                mb: 4,
                color: alpha('#fff', 0.9),
                maxWidth: 600,
                mx: 'auto',
              }}
            >
              Присоединяйтесь к нашей платформе сегодня и начните находить
              надёжных партнёров для развития вашего бизнеса
            </Typography>
            <Button
              variant="contained"
              size="large"
              className={styles.fadeInUp}
              style={{ animationDelay: '0.4s' }}
              sx={{
                backgroundColor: '#fff',
                color: theme.palette.primary.main,
                px: 5,
                py: 1.5,
                fontSize: '1.1rem',
                textTransform: 'none',
                borderRadius: 2,
                fontWeight: 600,
                transition: 'transform 0.3s, box-shadow 0.3s',
                '&:hover': {
                  backgroundColor: alpha('#fff', 0.9),
                  transform: 'scale(1.05)',
                  boxShadow: 8,
                },
              }}
            >
              Связаться с нами
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default HomeSections;
