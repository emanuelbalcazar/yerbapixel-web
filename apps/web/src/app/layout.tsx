import type { Metadata, Viewport } from "next";
import { Suspense, type CSSProperties } from "react";
import { buildGoogleFontsUrl } from "@pxlkit/ui-kit-core";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ServiceWorkerRegister } from "@/components/pwa/service-worker-register";
import { RouteLoader } from "@/components/shared/route-loader";
import { toastConfig, toastIsTop } from "@/config/toast";
import { getMessages } from "@/lib/messages";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  applicationName: "YerbaPixel",
  title: {
    default: "YerbaPixel Games",
    template: "%s · YerbaPixel",
  },
  description:
    "Portal del estudio indie: arcade en el navegador, blog y portfolio.",
  appleWebApp: {
    capable: true,
    title: "YerbaPixel",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
  },
  other: {
    // Safari sigue leyendo este nombre. Next solo emite mobile-web-app-capable.
    "apple-mobile-web-app-capable": "yes",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const messages = getMessages("es");
  const toastBelowHeader =
    toastConfig.belowHeader && toastIsTop(toastConfig.position);

  return (
    <html
      lang="es"
      className="dark h-full"
      data-toast-below-header={toastBelowHeader ? "true" : undefined}
      style={
        toastBelowHeader
          ? ({
              "--toast-header-offset": toastConfig.belowHeaderOffset,
            } as CSSProperties)
          : undefined
      }
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link rel="stylesheet" href={buildGoogleFontsUrl("en")} />
      </head>
      <body className="flex min-h-full flex-col antialiased">
        <Providers>
          <ServiceWorkerRegister />
          <Suspense fallback={null}>
            <RouteLoader />
          </Suspense>
          <SiteHeader messages={messages} />
          <main className="flex flex-1 flex-col">{children}</main>
          <SiteFooter messages={messages} />
        </Providers>
      </body>
    </html>
  );
}
