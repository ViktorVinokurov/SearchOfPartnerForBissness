import {
  Box,
  Typography,
  Card,
  CardContent,
  Container,
  Stack,
  useTheme,
  alpha,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Chip,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import {
  PersonAdd,
  Search as SearchIcon,
  Chat,
  Description,
  VideoCall,
  Handshake,
  Security,
  Speed,
  VerifiedUser,
  Group,
  BusinessCenter,
  CheckCircle,
} from '@mui/icons-material';
import { useScrollAnimation } from '@/shared/lib/hooks';
import { TitleCard } from '@/widgets/titleCard';
import { BoxAnimation } from '@/widgets/BoxAnimation';
/**
 * Страница "О нас"
 */
export const AboutPage = () => {
  const theme = useTheme();

  const aboutAnimation = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
    triggerOnce: true,
  });

  const howItWorksAnimation = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
    triggerOnce: true,
  });

  const featuresAnimation = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
    triggerOnce: true,
  });

  const steps = [
    {
      label: 'Регистрация',
      description:
        'Зарегистрируйтесь на нашей платформе, создайте профиль вашего бизнеса и укажите сферу деятельности',
      icon: <PersonAdd sx={{ fontSize: 40 }} />,
    },
    {
      label: 'Поиск партнёров',
      description:
        'Используйте удобный поиск по различным тематикам и категориям бизнеса, чтобы найти подходящих партнёров',
      icon: <SearchIcon sx={{ fontSize: 40 }} />,
    },
    {
      label: 'Общение в чате',
      description:
        'Свяжитесь с потенциальными партнёрами через встроенный чат, обсудите детали сотрудничества и задайте все интересующие вопросы',
      icon: <Chat sx={{ fontSize: 40 }} />,
    },
    {
      label: 'Обмен документацией',
      description:
        'Получайте и отправляйте необходимую документацию прямо в чате - все файлы хранятся безопасно и доступны в любое время',
      icon: <Description sx={{ fontSize: 40 }} />,
    },
    {
      label: 'Планирование встречи',
      description:
        'Запланируйте видео-встречу в удобное для обеих сторон время через встроенный календарь',
      icon: <VideoCall sx={{ fontSize: 40 }} />,
    },
    {
      label: 'Видео-встреча',
      description:
        'Проводите видеоконференции в реальном времени прямо на платформе, обсуждайте все детали и принимайте решения',
      icon: <Handshake sx={{ fontSize: 40 }} />,
    },
  ];

  const features = [
    {
      icon: <SearchIcon sx={{ fontSize: 50 }} />,
      title: 'Умный поиск',
      description:
        'Мощная система поиска по категориям, тематикам и критериям бизнеса',
    },
    {
      icon: <Chat sx={{ fontSize: 50 }} />,
      title: 'Безопасный чат',
      description:
        'Защищённое общение с шифрованием сообщений и обменом документами',
    },
    {
      icon: <VideoCall sx={{ fontSize: 50 }} />,
      title: 'Видео-конференции',
      description:
        'Встроенные видео-встречи высокого качества без необходимости установки дополнительных программ',
    },
    {
      icon: <Security sx={{ fontSize: 50 }} />,
      title: 'Безопасность данных',
      description:
        'Все данные защищены современными методами шифрования и соответствуют стандартам безопасности',
    },
    {
      icon: <VerifiedUser sx={{ fontSize: 50 }} />,
      title: 'Проверенные партнёры',
      description:
        'Система верификации гарантирует, что вы общаетесь с реальными бизнесами',
    },
    {
      icon: <Speed sx={{ fontSize: 50 }} />,
      title: 'Быстрое подключение',
      description:
        'Начните искать партнёров уже через несколько минут после регистрации',
    },
  ];

  const advantages = [
    'Экономия времени на поиске партнёров',
    'Прямое общение без посредников',
    'Безопасный обмен документацией',
    'Удобное планирование встреч',
    'Все инструменты в одном месте',
    'Поддержка 24/7',
  ];

  return (
    <Box>
      <BoxAnimation>
        <TitleCard
          title="О нашей платформе"
          subtitle="Современная платформа для поиска деловых партнёров, которая
              объединяет бизнесы и помогает находить идеальные возможности для
              сотрудничества"
        />
      </BoxAnimation>
      {/* О проекте Section */}
      <Box
        ref={aboutAnimation.ref}
        sx={{
          py: 8,
          backgroundColor: '#f8f9fa',
          opacity: aboutAnimation.isVisible ? 1 : 0,
          transform: aboutAnimation.isVisible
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
                className="fadeInLeft"
                sx={{
                  fontWeight: 700,
                  mb: 3,
                  color: theme.palette.primary.main,
                }}
              >
                Для чего нужна наша платформа?
              </Typography>
              <Typography
                variant="body1"
                className="fadeInLeft"
                style={{ animationDelay: '0.2s' }}
                sx={{
                  color: '#666',
                  mb: 3,
                  fontSize: '1.1rem',
                  lineHeight: 1.8,
                }}
              >
                Наша платформа создана для того, чтобы упростить процесс поиска
                деловых партнёров и установления бизнес-связей. Мы понимаем, как
                сложно найти надёжного партнёра, который разделяет ваши ценности
                и цели.
              </Typography>
              <Typography
                variant="body1"
                className="fadeInLeft"
                style={{ animationDelay: '0.3s' }}
                sx={{
                  color: '#666',
                  mb: 3,
                  fontSize: '1.1rem',
                  lineHeight: 1.8,
                }}
              >
                Благодаря нашей системе, вы можете быстро находить подходящих
                партнёров по различным тематикам бизнеса, общаться с ними в
                удобном чате, обмениваться документацией и проводить
                видеоконференции - всё в одном месте.
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap" gap={2}>
                <Chip
                  icon={<BusinessCenter />}
                  label="B2B партнёрство"
                  color="primary"
                  sx={{ fontSize: '0.9rem', py: 2.5 }}
                />
                <Chip
                  icon={<Group />}
                  label="Бизнес-сеть"
                  color="primary"
                  sx={{ fontSize: '0.9rem', py: 2.5 }}
                />
                <Chip
                  icon={<Handshake />}
                  label="Сотрудничество"
                  color="primary"
                  sx={{ fontSize: '0.9rem', py: 2.5 }}
                />
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                className="fadeInRight"
                style={{ animationDelay: '0.2s' }}
                sx={{
                  width: '100%',
                  height: 400,
                  backgroundColor: alpha(theme.palette.primary.main, 0.1),
                  borderRadius: 4,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  p: 4,
                }}
              >
                <Stack spacing={3} sx={{ width: '100%' }}>
                  <Card
                    sx={{
                      p: 2,
                      backgroundColor: alpha(theme.palette.primary.main, 0.1),
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Экономия времени
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Находите партнёров за минуты, а не недели
                    </Typography>
                  </Card>
                  <Card
                    sx={{
                      p: 2,
                      backgroundColor: alpha(theme.palette.secondary.main, 0.1),
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Безопасность
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Все данные защищены и проверены
                    </Typography>
                  </Card>
                  <Card
                    sx={{
                      p: 2,
                      backgroundColor: alpha(theme.palette.primary.main, 0.1),
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Удобство
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Все инструменты в одном месте
                    </Typography>
                  </Card>
                </Stack>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Как это работает Section */}
      <Box
        ref={howItWorksAnimation.ref}
        sx={{
          py: 8,
          opacity: howItWorksAnimation.isVisible ? 1 : 0,
          transform: howItWorksAnimation.isVisible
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
              Как это работает?
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#666',
                maxWidth: 600,
                mx: 'auto',
              }}
            >
              Простой и понятный процесс поиска партнёров в несколько шагов
            </Typography>
          </Box>

          <Grid container spacing={4}>
            <Grid size={{ xs: 12, md: 8 }} sx={{ mx: 'auto' }}>
              <Stepper orientation="vertical">
                {steps.map((step, index) => (
                  <Step
                    key={step.label}
                    active={true}
                    className="fadeInUp"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <StepLabel
                      StepIconComponent={() => (
                        <Box
                          sx={{
                            color: theme.palette.primary.main,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {step.icon}
                        </Box>
                      )}
                      sx={{
                        '& .MuiStepLabel-label': {
                          fontSize: '1.2rem',
                          fontWeight: 600,
                        },
                      }}
                    >
                      {step.label}
                    </StepLabel>
                    <StepContent>
                      <Typography
                        variant="body1"
                        sx={{
                          color: '#666',
                          fontSize: '1rem',
                          lineHeight: 1.8,
                          mt: 1,
                        }}
                      >
                        {step.description}
                      </Typography>
                    </StepContent>
                  </Step>
                ))}
              </Stepper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Функции платформы Section */}
      <Box
        ref={featuresAnimation.ref}
        sx={{
          py: 8,
          backgroundColor: '#f8f9fa',
          opacity: featuresAnimation.isVisible ? 1 : 0,
          transform: featuresAnimation.isVisible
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
              Возможности платформы
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#666',
                maxWidth: 600,
                mx: 'auto',
              }}
            >
              Всё необходимое для успешного поиска и сотрудничества с партнёрами
            </Typography>
          </Box>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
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
                      {feature.icon}
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Преимущества Section */}
      <Box
        sx={{
          py: 8,
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                variant="h2"
                className="fadeInLeft"
                sx={{
                  fontWeight: 700,
                  mb: 3,
                  color: theme.palette.primary.main,
                }}
              >
                Преимущества использования
              </Typography>
              <Typography
                variant="body1"
                className="fadeInLeft"
                style={{ animationDelay: '0.2s' }}
                sx={{
                  color: '#666',
                  mb: 4,
                  fontSize: '1.1rem',
                  lineHeight: 1.8,
                }}
              >
                Наша платформа предоставляет все необходимые инструменты для
                эффективного поиска партнёров и установления деловых связей.
              </Typography>
              <Stack spacing={2}>
                {advantages.map((advantage, index) => (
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
                      {advantage}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                className="fadeInRight"
                style={{ animationDelay: '0.2s' }}
                sx={{
                  width: '100%',
                  height: 400,
                  backgroundColor: alpha(theme.palette.primary.main, 0.1),
                  borderRadius: 4,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  p: 4,
                }}
              >
                <Grid container spacing={3}>
                  <Grid size={{ xs: 6 }}>
                    <Card sx={{ p: 2, textAlign: 'center' }}>
                      <Typography
                        variant="h3"
                        sx={{
                          color: theme.palette.primary.main,
                          fontWeight: 700,
                        }}
                      >
                        1000+
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Активных пользователей
                      </Typography>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 6 }}>
                    <Card sx={{ p: 2, textAlign: 'center' }}>
                      <Typography
                        variant="h3"
                        sx={{
                          color: theme.palette.primary.main,
                          fontWeight: 700,
                        }}
                      >
                        500+
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Успешных партнёрств
                      </Typography>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 6 }}>
                    <Card sx={{ p: 2, textAlign: 'center' }}>
                      <Typography
                        variant="h3"
                        sx={{
                          color: theme.palette.primary.main,
                          fontWeight: 700,
                        }}
                      >
                        50+
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Категорий бизнеса
                      </Typography>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 6 }}>
                    <Card sx={{ p: 2, textAlign: 'center' }}>
                      <Typography
                        variant="h3"
                        sx={{
                          color: theme.palette.primary.main,
                          fontWeight: 700,
                        }}
                      >
                        24/7
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Поддержка
                      </Typography>
                    </Card>
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};
