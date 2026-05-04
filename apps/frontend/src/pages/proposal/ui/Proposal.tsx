import { Box, Typography, Stack, Avatar, Button } from '@mui/material';
import Grid from '@mui/material/Grid';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { useProposal } from '../model/useProposal';
import { CONTENT_MARGIN_X_SX } from '@/shared/config';
import { CardPaper } from '@/widgets/CardPaper/CardPaper';
import { File } from './File';
import { StatusChip } from '@/widgets/StatusChip/StatusChip';
import { ButtonVerification } from '@/widgets/ButtonVerification/ButtonVerification';
import { Status } from '@/entities/statuses';

const SECTION_LABEL_SX = {
  textTransform: 'uppercase' as const,
  letterSpacing: '0.05em',
} as const;

export const Proposal = () => {
  const { proposal, isMyCard, contactToPartner, isAuth, isContractStatus } = useProposal();
  return (
    <Box
      sx={{
        ...CONTENT_MARGIN_X_SX,
      }}
    >
      {/* Заголовок и чип */}
      <Box sx={{ mb: 3 }}>
        {proposal?.status && <StatusChip status={proposal?.status as Status} />}
        <Typography
          component="h1"
          variant="h4"
          fontWeight={700}
          sx={{
            fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2.125rem' },
            lineHeight: 1.3,
            color: 'text.primary',
          }}
        >
          {proposal?.title}
        </Typography>
      </Box>

      {/* Мета и автор в одной полосе */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'stretch', sm: 'center' }}
        spacing={{ xs: 2, sm: 3 }}
        sx={{ mb: 4 }}
      >
        <Stack
          direction="row"
          flexWrap="wrap"
          gap={2}
          sx={{ color: 'text.secondary' }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <CalendarTodayIcon fontSize="small" color="action" />
            <Typography variant="body2">
              {new Date(proposal?.createdAt as string).toLocaleDateString()}
            </Typography>
          </Stack>
          <Stack direction="row" alignItems="center" spacing={1}>
            <LocationOnIcon fontSize="small" color="action" />
            <Typography variant="body2">{proposal?.city}</Typography>
          </Stack>
        </Stack>
        <CardPaper
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            minWidth: { xs: 'auto', sm: 285 },
          }}
        >
          <Avatar
            src={proposal?.user.photo as string}
            sx={{ width: 56, height: 56 }}
          />
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: 'block', mb: 0.25 }}
            >
              Автор предложения
            </Typography>
            <Typography variant="subtitle1" fontWeight={600} noWrap>
              {proposal?.user.firstName} {proposal?.user.lastName}
            </Typography>
          </Box>
        </CardPaper>
      </Stack>

      {/* Описание (8 колонок) + Файлы (4 колонки) */}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <CardPaper
            sx={{
              display: 'flex',
              flexDirection: 'column',
              p: { xs: 3, md: 4 },
            }}
          >
            <Typography
              variant="subtitle2"
              color="text.secondary"
              fontWeight={600}
              sx={{ ...SECTION_LABEL_SX, mb: 1.5 }}
            >
              Описание
            </Typography>
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.7,
                whiteSpace: 'pre-line',
              }}
            >
              {proposal?.description}
            </Typography>
            <Box sx={{ marginTop: 'auto', marginLeft: 'auto' }}>
              {!isMyCard && (
                <ButtonVerification>
                  <Button
                    disabled={isContractStatus}
                    variant="contained"
                    onClick={contactToPartner}
                  >
                    {isContractStatus ? 'Контракт заключен' : 'Связаться с партнёром'}
                  </Button>
                </ButtonVerification>
              )}
            </Box>
          </CardPaper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <CardPaper sx={{ p: 2 }}>
            <Typography
              variant="subtitle2"
              color="text.secondary"
              fontWeight={600}
              sx={{ ...SECTION_LABEL_SX, mb: 2 }}
            >
              Файлы для скачивания
            </Typography>
            {isAuth && (
              <Stack spacing={1.5}>
                {proposal?.financialModel && (
                  <File name={proposal?.financialModel} />
                )}
                {proposal?.businessPlan && (
                  <File name={proposal?.businessPlan} />
                )}
                {proposal?.projectPresentation && (
                  <File name={proposal?.projectPresentation} />
                )}
              </Stack>
            )}
          </CardPaper>
        </Grid>
      </Grid>
    </Box>
  );
};
