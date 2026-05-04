import type { SxProps, Theme } from '@mui/material/styles';

/**
 * Размерная сетка отступов контента по горизонтали (marginX).
 * Используется для единообразных полей страниц во всём проекте.
 * Значения — в единицах theme.spacing() (по умолчанию 1 = 8px).
 */
export const LAYOUT_CONTENT_MARGIN_X = {
  xs: 0,
  sm: 0,
  md: 0,
  lg: 15,
} as const;

export type LayoutContentMarginX = typeof LAYOUT_CONTENT_MARGIN_X;

/**
 * Готовый sx для горизонтальных полей контента:
 * sx={{ ...CONTENT_MARGIN_X_SX, ...otherSx }}
 */
export const CONTENT_MARGIN_X_SX: SxProps<Theme> = {
  marginX: LAYOUT_CONTENT_MARGIN_X,
  marginY: 4,
  px: { xs: 2, sm: 4, md: 6 },
  py: { xs: 3, sm: 4, md: 5 },
};
