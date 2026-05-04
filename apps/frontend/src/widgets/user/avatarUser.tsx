import { User } from '@/shared/types/user.type';
import { Stack, Avatar, Typography, TypographyProps } from '@mui/material';

export const AvatarUser = ({
  lastName,
  firstName,
  photo,
  textSize = 'body2',
  alignItems,
  isRevers = false,
}: Omit<User, keyof Omit<User, 'lastName' | 'firstName' | 'photo'>> & {
  textSize?: TypographyProps['variant'];
  alignItems?: string;
  isRevers?: boolean;
}) => {
  const fullName = `${firstName} ${lastName}`;
  const dataUI = [
    <Avatar key="avatar" alt={fullName} src={photo as string} />,
    <Stack key="name">
      <Typography variant={textSize} color="text.secondary">
        {fullName}
      </Typography>
    </Stack>,
  ];

  return (
    <Stack spacing={2} direction="row" alignItems={alignItems}>
      {isRevers ? [...dataUI].reverse() : dataUI}
    </Stack>
  );
};
