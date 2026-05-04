import { BoxAnimation } from '@/widgets/BoxAnimation';
import { CategoryCard } from './CategoryCard';
import { TitleCard } from '@/widgets/titleCard';
import { Box } from '@mui/material';
import Grid from '@mui/material/Grid';
import { CONTENT_MARGIN_X_SX } from '@/shared/config';
import { useCategory } from '../model/useCategory';

export const CategorySearch = () => {
  const { categories } = useCategory();
  return (
    <>
      <BoxAnimation>
        <TitleCard title="Категории"></TitleCard>
      </BoxAnimation>
      <Box sx={{ ...CONTENT_MARGIN_X_SX }}>
        <Grid container spacing={2}>
          {categories.map(category => (
            <Grid key={category.id} size={{ xs: 12, sm: 6, md: 3 }}>
              <CategoryCard category={category} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
};
