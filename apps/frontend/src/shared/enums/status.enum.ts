import type { ChipProps } from '@mui/material/Chip';
import PersonSearchIcon from '@mui/icons-material/PersonSearch';
import { SvgIconTypeMap } from '@mui/material';
import { OverridableComponent } from '@mui/material/OverridableComponent';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';

/** Коды статуса предложения (задача, заявка и т.п.) */
export type StatusCode = 0 | 1 | 2;

export interface StatusOption {
  label: string;
  color: ChipProps['color'];
  icon: OverridableComponent<SvgIconTypeMap<{}, 'svg'>> & {
    muiName: string;
  };
}

export const STATUS_MAP: Record<StatusCode, StatusOption> = {
  0: { label: 'Ищу партнёра', color: 'primary', icon: PersonSearchIcon },
  1: { label: 'Переговоры', color: 'warning', icon: SupportAgentIcon },
  2: { label: 'Контракт', color: 'success', icon:  AssignmentTurnedInIcon },
};

export const getStatusOption = (status: number): StatusOption =>
  STATUS_MAP[status as StatusCode] ?? STATUS_MAP[0];
