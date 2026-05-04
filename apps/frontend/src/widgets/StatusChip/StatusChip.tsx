import { Chip, ChipProps, Icon, SxProps, Theme } from '@mui/material';
import { Status } from '@/entities/statuses';
import { SIcon } from '../SIcon';

export const StatusChip = ({ status, sx }: { status: Status , sx?:SxProps<Theme>}) => {
  return (
    <Chip
      label={status.name}
      size="small"
      color={status.color as ChipProps['color']}
      icon={<SIcon icon={status.icon as string} />}
      sx={{ mb: 2, ...sx }}
    />
  );
};