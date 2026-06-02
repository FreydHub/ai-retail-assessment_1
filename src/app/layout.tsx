import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Оценка готовности ритейла к ИИ",
  description: "Пройдите опрос из 8 шагов и получите персонализированную оценку готовности вашего ритейла к внедрению искусственного интеллекта.",
  keywords: ["ритейл", "ИИ", "AI", "оценка готовности", "цифровая трансформация", "retail", "artificial intelligence"],
  authors: [{ name: "AI Retail Assessment" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Оценка готовности ритейла к ИИ",
    description: "Персонализированная оценка готовности вашего бизнеса к внедрению ИИ",
    siteName: "AI Retail Assessment",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Оценка готовности ритейла к ИИ",
    description: "Персонализированная оценка готовности вашего бизнеса к внедрению ИИ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
