import { Box, IconButton, alpha, useTheme } from '@mui/material';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import { useState, useRef } from 'react';

interface VideoPlayerProps {
  src?: string;
  poster?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Компонент видеоплеера с поддержкой placeholder
 * Если src не указан, показывает анимированный placeholder
 */
export const VideoPlayer = ({
  src,
  poster,
  autoPlay = true,
  loop = true,
  muted = true,
  className,
  style,
}: VideoPlayerProps) => {
  const theme = useTheme();
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlaceholder, setShowPlaceholder] = useState(!src);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
      setShowPlaceholder(false);
    }
  };

  if (showPlaceholder || !src) {
    return (
      <Box
        className={className}
        style={style}
        sx={{
          width: '100%',
          height: '100%',
          position: 'relative',
          borderRadius: 4,
          overflow: 'hidden',
          backgroundColor: alpha('#fff', 0.1),
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          '&:hover .play-button': {
            transform: 'scale(1.1)',
          },
        }}
        onClick={handlePlay}
      >
        {/* Анимированный фон */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.3)} 0%, ${alpha(theme.palette.secondary.main, 0.3)} 100%)`,
            animation: 'gradientShift 3s ease infinite',
            '@keyframes gradientShift': {
              '0%, 100%': {
                background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.3)} 0%, ${alpha(theme.palette.secondary.main, 0.3)} 100%)`,
              },
              '50%': {
                background: `linear-gradient(135deg, ${alpha(theme.palette.secondary.main, 0.3)} 0%, ${alpha(theme.palette.primary.main, 0.3)} 100%)`,
              },
            },
          }}
        />

        {/* Анимированные элементы */}
        <Box
          sx={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            opacity: 0.6,
          }}
        >
          {/* Иконки партнёрства */}
          <Box
            sx={{
              position: 'absolute',
              top: '20%',
              left: '20%',
              animation: 'float 3s ease-in-out infinite',
              '@keyframes float': {
                '0%, 100%': { transform: 'translateY(0px)' },
                '50%': { transform: 'translateY(-20px)' },
              },
            }}
          >
            <Box
              component="svg"
              width="60"
              height="60"
              viewBox="0 0 24 24"
              fill="none"
              sx={{ color: '#fff' }}
            >
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                fill="currentColor"
              />
            </Box>
          </Box>

          <Box
            sx={{
              position: 'absolute',
              top: '30%',
              right: '25%',
              animation: 'float 3s ease-in-out infinite',
              animationDelay: '0.5s',
            }}
          >
            <Box
              component="svg"
              width="50"
              height="50"
              viewBox="0 0 24 24"
              fill="none"
              sx={{ color: '#fff' }}
            >
              <path
                d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"
                fill="currentColor"
              />
            </Box>
          </Box>

          <Box
            sx={{
              position: 'absolute',
              bottom: '25%',
              left: '30%',
              animation: 'float 3s ease-in-out infinite',
              animationDelay: '1s',
            }}
          >
            <Box
              component="svg"
              width="55"
              height="55"
              viewBox="0 0 24 24"
              fill="none"
              sx={{ color: '#fff' }}
            >
              <path
                d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"
                fill="currentColor"
              />
            </Box>
          </Box>
        </Box>

        {/* Кнопка воспроизведения */}
        <IconButton
          className="play-button"
          sx={{
            position: 'relative',
            zIndex: 2,
            color: '#fff',
            transition: 'transform 0.3s',
            '&:hover': {
              color: alpha('#fff', 0.9),
            },
          }}
        >
          <PlayCircleOutlineIcon sx={{ fontSize: 80 }} />
        </IconButton>
      </Box>
    );
  }

  return (
    <Box
      className={className}
      style={style}
      sx={{
        width: '100%',
        height: '100%',
        position: 'relative',
        borderRadius: 4,
        overflow: 'hidden',
        backgroundColor: '#000',
      }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        playsInline
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      {!isPlaying && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: alpha('#000', 0.3),
            cursor: 'pointer',
          }}
          onClick={handlePlay}
        >
          <IconButton
            sx={{
              color: '#fff',
              '&:hover': {
                color: alpha('#fff', 0.9),
              },
            }}
          >
            <PlayCircleOutlineIcon sx={{ fontSize: 80 }} />
          </IconButton>
        </Box>
      )}
    </Box>
  );
};

