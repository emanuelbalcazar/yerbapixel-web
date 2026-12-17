'use client';

import { PxlKitSurfaceProvider, PxlKitToastProvider } from '@pxlkit/ui-kit';
import { toastConfig } from '@/config/toast';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <PxlKitSurfaceProvider surface="pixel">
      <PxlKitToastProvider
        position={toastConfig.position}
        hotkey={toastConfig.hotkey}
      >
        {children}
      </PxlKitToastProvider>
    </PxlKitSurfaceProvider>
  );
}
