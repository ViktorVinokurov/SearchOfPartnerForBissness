import { BadRequestException } from '@nestjs/common';

export function checkParams(
  params: Record<string, string | undefined | number>,
) {
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') {
      const parsed = Number(value);
      params[key] = parsed;
      if (!Number.isInteger(parsed) || parsed <= 0) {
        throw new BadRequestException(
          `${key} должен быть положительным числом`,
        );
      }
    }
  }
  return params;
}
