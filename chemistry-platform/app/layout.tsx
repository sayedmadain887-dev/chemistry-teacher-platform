import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import { ToastProvider } from "@/components/shared/Toast";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const cairo = Cairo({ 
  subsets: ["arabic"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "أكاديمية الأستاذ - تعلم الكيمياء بطريقة مختلفة",
  description: "منصة تعليمية احترافية لأستاذ كيمياء، تقدم كورسات للمرحلة الإعدادية والثانوية مع شرح مفصل واختبارات تفاعلية.",
  openGraph: {
    title: "أكاديمية الأستاذ - تعلم الكيمياء بطريقة مختلفة",
    description: "منصة تعليمية احترافية لأستاذ كيمياء",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className={`${cairo.className} min-h-screen bg-slate-50`}>
        <AuthProvider>
          <ToastProvider>
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
