import { FeedOutlined, SearchRounded } from '@mui/icons-material';
import { Box, IconButton, Paper, Stack, Typography } from '@mui/material';
import { Proposal } from '@/entities/proposals';
import { SIcon } from '@/widgets/SIcon';
import { useAnalyticsOfferCard } from '../model';

type AnalyticsOfferCardProps = {
  offer: Proposal;
  onOpenDetails: (offerId: number, categoryId: number) => void;
};

export const AnalyticsOfferCard = ({
  offer,
  onOpenDetails,
}: AnalyticsOfferCardProps) => {
  const { canOpenDetails, handleOpen, handleKeyDown, handleDelete } = useAnalyticsOfferCard({
    offer,
    onOpenDetails,
  });

  return (
    <Paper
      elevation={0}
      sx={{
        '--offer-action-width': '0px',
        borderRadius: 2.5,
        border: '1px solid #e9edf3',
        backgroundColor: '#fff',
        overflow: 'hidden',
        '&:hover': {
          borderColor: 'rgba(156,39,176,0.28)',
          boxShadow: '0 8px 20px rgba(15,23,42,0.06)',
        },
        '&:hover, &:focus-within': {
          '--offer-action-width': '132px',
        },
        '&:hover .offer-view-btn, &:focus-within .offer-view-btn': {
          opacity: 1,
          transform: 'translateX(0)',
          pointerEvents: 'auto',
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: { xs: 1.25, md: 0 },
          alignItems: 'stretch',
        }}
      >
        <Box
          sx={{
            p: { xs: 1.5, md: 1.75 },
            flex: 1,
            minWidth: 0,
            width: {
              xs: '100%',
              md: 'calc(100% - var(--offer-action-width))',
            },
            transition: 'width 240ms ease',
          }}
        >
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', md: 'center' }}
            spacing={1.25}
          >
            <Stack
              direction="row"
              spacing={1.25}
              alignItems="flex-start"
              sx={{ flex: 1 }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: '#f3f5fb',
                  color: 'primary.main',
                  flexShrink: 0,
                }}
              >
                <FeedOutlined sx={{ fontSize: 18 }} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  {offer.title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {offer.category?.title}
                </Typography>
              </Box>
            </Stack>

            <Box
              sx={{
                px: 1.25,
                py: 0.5,
                borderRadius: 2,
                fontSize: 12,
                fontWeight: 600,
                backgroundColor: offer.status.color,
                color: '#fff',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
              }}
            >
              <SIcon icon={offer.status.icon!} />
              {offer.status.name}
            </Box>
          </Stack>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            alignItems="center"
            spacing={1}
            sx={{ mt: 1.25 }}
          >
            <IconButton color='primary'>
              <SIcon icon="Edit" />
            </IconButton>
            <IconButton color='error' onClick={(event: React.MouseEvent<HTMLButtonElement>) => handleDelete(event)}>
              <SIcon icon="Delete" />
            </IconButton>
            <Paper
              elevation={0}
              sx={{
                px: 1.25,
                py: 0.75,
                borderRadius: 2,
                border: '1px solid #edf1f6',
                backgroundColor: '#f9fafc',
              }}
            >
              <Typography variant="caption" color="text.secondary">
                Предложений: <strong>{0}</strong>
              </Typography>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                px: 1.25,
                py: 0.75,
                borderRadius: 2,
                border: '1px solid #edf1f6',
                backgroundColor: '#f9fafc',
              }}
            >
              <Typography variant="caption" color="text.secondary">
                Откликов: <strong>{0}</strong>
              </Typography>
            </Paper>

            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ alignSelf: 'center' }}
            >
              {new Date(offer.createdAt).toLocaleDateString()}
            </Typography>
          </Stack>
        </Box>

        <Box
          className="offer-view-btn"
          role="button"
          tabIndex={canOpenDetails ? 0 : -1}
          onClick={handleOpen}
          onKeyDown={handleKeyDown}
          sx={{
            width: { xs: '100%', md: 'var(--offer-action-width)' },
            overflow: 'hidden',
            display: 'grid',
            placeItems: 'center',
            alignItems: 'center',
            alignSelf: 'stretch',
            minHeight: '100%',
            opacity: { xs: 1, md: 0 },
            transform: { xs: 'translateX(0)', md: 'translateX(16px)' },
            pointerEvents: { xs: 'auto', md: 'none' },
            transition:
              'width 240ms ease, opacity 220ms ease, transform 220ms ease',
            flexShrink: 0,
            borderLeft: { xs: 'none', md: '1px solid #edf1f6' },
            cursor: canOpenDetails ? 'pointer' : 'not-allowed',
            background: {
              xs: 'transparent',
              md: 'linear-gradient(180deg, rgba(156,39,176,0.12) 0%, rgba(156,39,176,0.2) 100%)',
            },
          }}
        >
          <SearchRounded
            sx={{
              fontSize: 30,
              color: canOpenDetails
                ? 'primary.dark'
                : 'rgba(123, 123, 123, 0.6)',
            }}
          />
        </Box>
      </Box>
    </Paper>
  );
};
