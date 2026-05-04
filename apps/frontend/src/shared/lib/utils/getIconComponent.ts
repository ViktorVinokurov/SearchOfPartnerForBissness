import * as Icons from '@mui/icons-material';

export const getIconComponent = (iconKey: unknown) => {
  if (typeof iconKey !== 'string') {
    return null;
  }

  const IconComponent = Icons[iconKey as keyof typeof Icons];
  return IconComponent || null;
};
