import {
  Grid,
  Container,
} from '@mui/material';
import { UserInfo } from './UserInfo';
import { ButtonCreateContract } from './ButtonCreateContract';
import { Analitics } from './Analitics';


export const ProfileUser = () => {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }}>
      <Grid container spacing={3} alignItems="stretch">
        <Grid size={{ xs: 12, md: 6, lg: 4 }} sx={{ display: 'flex' }}>
          <UserInfo />
        </Grid>
        <Grid size={{ xs: 12, md: 6, lg: 8 }} sx={{ display: 'flex' }}>
          <Analitics />
        </Grid>
      </Grid>

      <ButtonCreateContract  />
    </Container>
  );
};