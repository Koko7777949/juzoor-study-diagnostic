import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "جذور | حلل مشكلتك خطوة بخطوة",
  description:
    "تطبيق جذور يرشدك من أي مشكلة تواجهها إلى أقرب سبب، ثم يقارن الحلول ويرسم لك خطة صغيرة قابلة للتنفيذ. دراسة، شغل، حياة شخصية — كلها في مكان واحد.",
  keywords: ["جذور", "تشخيص", "حل مشاكل", "تفكير", "تنظيم وقت", "قرارات", "مذاكرة", "تطوير نفس", "ضغط نفسي"],
  authors: [{ name: "Koko7777949" }],
  repository: "https://github.com/Koko7777949/juzoor-study-diagnostic",
  manifest: "/manifest.json",
  openGraph: {
    title: "جذور | حلل مشكلتك خطوة بخطوة",
    description: "تطبيق جذور يرشدك من أي مشكلة إلى أقرب سبب، ثم يقارن الحلول ويرسم خطة قابلة للتنفيذ.",
    type: "website",
    locale: "ar_EG",
  },
  appleWebApp: {
    capable: true,
    title: "جذور",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0F6766",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${cairo.variable} font-cairo antialiased bg-app-bg text-app-text min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
