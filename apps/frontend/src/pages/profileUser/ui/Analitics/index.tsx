import {
  FolderOpenRounded,
  ChatBubbleOutlineRounded,
  BoltRounded,
  WorkspacesOutlined,
} from '@mui/icons-material';
import { Stack, Paper, Box, Typography, Grid } from '@mui/material';
import { generatePath, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/shared/config';
import { useAnalitics } from './model';
import { AnalyticsOfferCard, AnalyticsSummaryCard } from './ui';

export const Analitics = () => {
  const navigate = useNavigate();
  const { totalResponses, activeOffersCount, proposals } = useAnalitics();

  return (
    <Stack spacing={0} sx={{ width: '100%' }}>
      <Paper
        sx={{
          p: { xs: 2.5, md: 3 },
          borderRadius: 4,
          border: '1px solid',
          borderColor: '#e7eaf0',
          backgroundColor: '#fff',
          boxShadow: '0 8px 24px rgba(15, 23, 42, 0.05)',
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            height: 4,
            background: 'linear-gradient(90deg, #9C27B0 0%, #DC004E 100%)',
          },
        }}
      >
        <Stack spacing={2.5}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Аналитика предложений
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Сводка по карточкам поиска партнеров
            </Typography>
          </Box>

          <Grid container spacing={1.5}>
            <Grid size={{ xs: 12, sm: 4 }}>
              <AnalyticsSummaryCard
                title="Всего карточек"
                value={proposals.length}
                icon={<FolderOpenRounded sx={{ fontSize: 18 }} />}
                iconBgColor="rgba(156,39,176,0.12)"
                iconColor="primary.main"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <AnalyticsSummaryCard
                title="Отклики"
                value={totalResponses}
                icon={<ChatBubbleOutlineRounded sx={{ fontSize: 17 }} />}
                iconBgColor="rgba(220,0,78,0.12)"
                iconColor="secondary.main"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <AnalyticsSummaryCard
                title="Активные"
                value={activeOffersCount}
                icon={<BoltRounded sx={{ fontSize: 18 }} />}
                iconBgColor="rgba(46,125,50,0.12)"
                iconColor="success.main"
              />
            </Grid>
          </Grid>

          <Paper
            elevation={0}
            sx={{
              borderRadius: 3,
              border: '1px solid',
              borderColor: '#e7eaf0',
              overflow: 'hidden',
            }}
          >
            <Box
              sx={{
                px: { xs: 2, md: 2.5 },
                py: 1.5,
                backgroundColor: '#f7f9fc',
                borderBottom: '1px solid #e7eaf0',
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center">
                <WorkspacesOutlined
                  sx={{ fontSize: 18, color: 'primary.main' }}
                />
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  Созданные программы
                </Typography>
              </Stack>
            </Box>

            <Stack spacing={1.25} sx={{ p: { xs: 1.5, md: 2 } }}>
              {proposals.map(offer => (
                <AnalyticsOfferCard
                  key={offer.id}
                  offer={offer}
                  onOpenDetails={(offerId, categoryId) => {
                    navigate(
                      generatePath(ROUTES.TASK, {
                        categoryId: String(categoryId),
                        idTask: String(offerId),
                      })
                    );
                  }}
                />
              ))}
            </Stack>
          </Paper>
        </Stack>
      </Paper>
    </Stack>
  );
};
