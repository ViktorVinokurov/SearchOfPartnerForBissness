import { theme } from '@/shared/config';
import { useScrollAnimation } from '@/shared/lib/hooks';
import { BoxAnimationProps } from '@/shared/types/BoxAnimation.type';
import { Box } from '@mui/material';

const initialBackground = `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`;
export const BoxAnimation = ({
  children,
  background = initialBackground,
  className,
  color = '#fff',
  marginX = 0,
}: BoxAnimationProps) => {
  const animation = useScrollAnimation<HTMLDivElement>({
    threshold: 0.1,
    triggerOnce: true,
  });
  return (
    <Box
      className={className}
      ref={animation.ref}
      sx={{
        background: background,
        py: 10,
        color,
        mx: marginX,
        opacity: animation.isVisible ? 1 : 0,
        transform: animation.isVisible ? 'translateY(0)' : 'translateY(50px)',
        transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
      }}
    >
      {children}
    </Box>
  );
};
