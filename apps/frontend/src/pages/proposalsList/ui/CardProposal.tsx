import {
  Card,
  CardContent,
  Stack,
  Avatar,
  Typography,
  Divider,
  Box,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { generatePath, useNavigate, useParams } from 'react-router-dom';
import { ROUTES } from '@/shared/config';
import { StatusChip } from '@/widgets/StatusChip/StatusChip';
import { Proposal } from '@/entities/proposals';

export const CardTask = ({ proposal }: { proposal: Proposal }) => {
  const navigate = useNavigate();
  const { categoryId } = useParams<{ categoryId: string }>();
  return (
    <Card
      sx={{
        cursor: 'pointer',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
      onClick={() =>
        navigate(
          generatePath(ROUTES.PROPOSAL, {
            categoryId: String(categoryId),
            idProposal: String(proposal.id),
          })
        )
      }
    >
      <CardContent
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0,
        }}
      >
        <Stack spacing={2} direction="row">
          <Avatar
            alt={proposal.user.firstName + ' ' + proposal.user.lastName}
            src={proposal.user.photo as string}
          />
          <Stack sx={{ width: '100%' }}>
            <Typography variant="h6" color="inherit">
              {proposal.title}
            </Typography>
            <Box display="flex">
              <Typography variant="body2" color="text.secondary">
                {proposal.user.firstName + ' ' + proposal.user.lastName}
              </Typography>
              <StatusChip
                status={proposal.status}
                sx={{ mb: 0, ml: 'auto' }}
              ></StatusChip>
            </Box>
          </Stack>
        </Stack>
        <Divider flexItem sx={{ marginY: 2 }} />
        <Box sx={{ display: 'flex', gap: 0.5, alignItems:'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <CalendarTodayIcon />
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ marginLeft: 1 }}
            >
              {new Date(proposal.createdAt).toLocaleDateString()}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', ml: 2 }}>
            <LocationOnIcon fontSize="small" color="action" />
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ marginLeft: 1 }}
            >
              {proposal.city}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
