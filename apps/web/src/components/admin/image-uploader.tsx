'use client';

import Image from 'next/image';
import { useId, useRef, useState } from 'react';
import { PixelButton } from '@pxlkit/ui-kit';
import { Upload } from '@pxlkit/ui';
import { uploadGameAsset } from '@/lib/upload-game-asset';
import { PxlIcon } from '@/components/shared/pxl-icon';

type ImageUploaderProps = {
  folder: string;
  value: string;
  onChange: (url: string) => void;
  label: string;
  hint?: string;
  disabled?: boolean;
};

export function ImageUploader({
  folder,
  value,
  onChange,
  label,
  hint,
  disabled = false,
}: ImageUploaderProps) {
  const inputId = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onFile(file: File | null) {
    if (!file) return;
    setPending(true);
    setError(null);
    try {
      const url = await uploadGameAsset(folder, file);
      onChange(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo subir.');
    } finally {
      setPending(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-xs text-retro-muted">{label}</span>
      {value ? (
        <div className="relative h-28 w-full max-w-xs overflow-hidden rounded-md border border-retro-border bg-retro-bg">
          <Image
            key={value}
            src={value}
            alt=""
            fill
            className="object-cover"
            sizes="320px"
          />
        </div>
      ) : null}
      <div className="flex flex-wrap items-center gap-2">
        <input
          ref={fileRef}
          id={inputId}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="sr-only"
          disabled={disabled || pending}
          onChange={(e) => void onFile(e.target.files?.[0] ?? null)}
        />
        <PixelButton
          type="button"
          tone="neutral"
          variant="outline"
          size="sm"
          disabled={disabled || pending}
          onClick={() => fileRef.current?.click()}
        >
          <span className="inline-flex items-center gap-2">
            <PxlIcon icon={Upload} size={14} className="shrink-0" />
            {pending ? 'Subiendo…' : label}
          </span>
        </PixelButton>
        {value ? (
          <PixelButton
            type="button"
            tone="red"
            variant="ghost"
            size="sm"
            disabled={disabled || pending}
            onClick={() => onChange('')}
          >
            Quitar
          </PixelButton>
        ) : null}
      </div>
      {hint ? <p className="font-mono text-[11px] text-retro-muted">{hint}</p> : null}
      {error ? (
        <p className="font-mono text-xs text-retro-red" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
