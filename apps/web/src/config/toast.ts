/**
 * Dónde aparecen los toasts de la app.
 * Cambiá `position` y, si hace falta, el offset bajo el header.
 */
export const toastPositions = [
  'top-left',
  'top-right',
  'top-center',
  'bottom-left',
  'bottom-right',
  'bottom-center',
] as const;

export type ToastPosition = (typeof toastPositions)[number];

export const toastConfig = {
  /** Esquina / borde donde se apilan los avisos. */
  position: 'top-left' as ToastPosition,
  /**
   * Si la posición es top-*, baja el viewport debajo del header sticky.
   * En bottom-* se ignora.
   */
  belowHeader: true,
  /** Distancia desde arriba cuando `belowHeader` está activo. */
  belowHeaderOffset: '4.5rem',
  /**
   * Atajo para enfocar el viewport de toasts (default del kit: F8).
   * `false` lo apaga: evita un bug del kit con eventos sin `key`.
   */
  hotkey: false as string | false,
};

export function toastIsTop(position: ToastPosition = toastConfig.position): boolean {
  return position.startsWith('top-');
}
