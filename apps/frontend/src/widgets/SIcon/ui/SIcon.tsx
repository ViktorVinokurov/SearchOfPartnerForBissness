import { getIconComponent } from '@/shared/lib/utils';
export const SIcon = ({ icon }: { icon: string }) => {
  const IconComponent = getIconComponent(icon);
  return IconComponent ? <IconComponent /> : null;
};