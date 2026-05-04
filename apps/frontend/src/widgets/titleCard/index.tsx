import { TPropsTitleCard } from "@/shared/types/titleCard.type"
import { Container, Box, Typography, alpha } from "@mui/material"

export const TitleCard = ({title, subtitle}:TPropsTitleCard) => {
    return (
        <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
          <Typography
            variant="h1"
            className="fadeInUp"
            sx={{
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontWeight: 700,
              mb: 3,
              color: '#fff',
            }}
          >
            {title}
          </Typography>
          <Typography
            variant="h5"
            className="fadeInUp"
            style={{ animationDelay: '0.2s' }}
            sx={{
              color: alpha('#fff', 0.9),
              fontSize: { xs: '1.1rem', md: '1.25rem' },
              lineHeight: 1.8,
            }}
          >
            {subtitle}
          </Typography>
        </Box>
      </Container>
    )
}