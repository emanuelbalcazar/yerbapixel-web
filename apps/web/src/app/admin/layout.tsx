import type { ReactNode } from "react";

/** Shell del admin. El guard de rol entra más adelante. */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6">{children}</div>;
}
