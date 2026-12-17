'use client';

import { usePathname, useRouter } from 'next/navigation';
import { PixelPagination } from '@pxlkit/ui-kit';

type BlogPaginationProps = {
  page: number;
  totalPages: number;
  prevLabel: string;
  nextLabel: string;
  ariaLabel: string;
};

export function BlogPagination({
  page,
  totalPages,
  prevLabel,
  nextLabel,
  ariaLabel,
}: BlogPaginationProps) {
  const router = useRouter();
  const pathname = usePathname();

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="mt-10 flex justify-center">
      <PixelPagination
        page={page}
        total={totalPages}
        prevLabel={prevLabel}
        nextLabel={nextLabel}
        ariaLabel={ariaLabel}
        onChange={(next) => {
          router.push(next <= 1 ? pathname : `${pathname}?page=${next}`);
        }}
      />
    </div>
  );
}
