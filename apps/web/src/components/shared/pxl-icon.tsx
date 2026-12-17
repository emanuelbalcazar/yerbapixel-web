import { PxlKitIcon, type PxlKitData } from '@pxlkit/core';

type PxlIconProps = {
  icon: PxlKitData;
  size?: number;
  className?: string;
};

/** Atajo para iconos pixel de Pxlkit. */
export function PxlIcon({ icon, size = 20, className }: PxlIconProps) {
  return (
    <PxlKitIcon
      icon={icon}
      size={size}
      decorative
      className={className}
    />
  );
}
