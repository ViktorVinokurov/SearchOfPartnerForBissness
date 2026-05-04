import { ROUTES } from "@/shared/config";
import { AddRounded, ArrowForwardRounded } from "@mui/icons-material";
import { Paper, Stack, Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export const ButtonCreateContract = () => {
  return (
    <Paper
        sx={{
          mt: 3,
          p: { xs: 2.5, md: 3.25 },
          borderRadius: 5,
          border: '1px solid #e6d9ef',
          background: 'linear-gradient(145deg, #ffffff 0%, #faf5ff 100%)',
          boxShadow: '0 14px 34px rgba(156,39,176,0.10)',
        }}
      >
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          alignItems={{ xs: 'flex-start', md: 'center' }}
          justifyContent="space-between"
        >
          <Stack spacing={0.75}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'primary.main',
                  color: '#fff',
                }}
              >
                <AddRounded fontSize="small" />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Создать новое предложение
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              Опубликуйте новую карточку поиска партнера и начните получать отклики.
            </Typography>
          </Stack>

          <Button
            component={Link}
            to={ROUTES.CATEGORY_SEARCH}
            variant="contained"
            endIcon={<ArrowForwardRounded />}
            sx={{
              borderRadius: 999,
              px: 2.75,
              py: 1.1,
              minWidth: { xs: '100%', md: 'auto' },
              background: 'linear-gradient(90deg, #9C27B0 0%, #DC004E 100%)',
              boxShadow: '0 10px 22px rgba(156,39,176,0.28)',
            }}
          >
            Перейти к созданию
          </Button>
        </Stack>
      </Paper>
  );
};