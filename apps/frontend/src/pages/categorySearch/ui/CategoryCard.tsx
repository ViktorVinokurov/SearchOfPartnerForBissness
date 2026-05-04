import * as Icons from '@mui/icons-material';
import { Category } from '@/shared/types/category.type';
import {
  Card,
  CardContent,
  Stack,
  Typography,
  alpha,
  Box,
} from '@mui/material';
import { generatePath, useNavigate } from 'react-router-dom';
import { ROUTES, theme } from '@/shared/config';
type CategoryCardProps = {
  category: Category;
};

export const CategoryCard = ({ category }: CategoryCardProps) => {
  const { title, icon, id } = category;
  const navigate = useNavigate();
  const IconComponent = Icons[icon as keyof typeof Icons];
  return (
    <Card
      variant="outlined"
      sx={{
        cursor: 'pointer',
        color: 'text.primary',
        boxShadow: `0 12px 26px ${alpha(theme.palette.primary.dark, 0.28)}`,
        transition: 'all 0.3s ease',
        '&:hover': {
          backgroundColor: 'primary.main',
          color: 'common.white',
        },
        '&:hover svg': {
          color: 'common.white',
        },
      }}
      onClick={() =>
        navigate(
          generatePath(ROUTES.CATEGORY_SEARCH_WITH_PARAMS, {
            categoryId: String(id),
          })
        )
      }
    >
      <CardContent>
        <Stack spacing={1}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: alpha(theme.palette.primary.main, 0.12),
              backdropFilter: 'blur(6px)',
              border: `1px solid ${alpha(theme.palette.primary.main, 0.16)}`,
              '& svg': {
                color: 'common.primary',
                fontSize: 30,
              },
            }}
          >
            <IconComponent fontSize="small" />
          </Box>
          <Typography variant="h6" color="common.primary">
            {title}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
};
