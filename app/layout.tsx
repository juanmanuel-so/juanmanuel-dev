import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@teispace/next-themes";
import { getTheme } from "@teispace/next-themes/server";
import { LavaLampBackground } from "@/components/background";
import { TopBar } from "@/components/top-bar";

const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Juan Manuel",
  description: "Portafolio Juan Manuel Sandoval Olavarría. Desarrollador Web Fullstack",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialTheme = await getTheme();
  return (
    <html
      lang="es"
      className={cn("antialiased font-sans", schibsted.variable)}
      suppressHydrationWarning
    >
      <body className="min-h-full">
        <div className="fixed inset-0 -z-50">
          <LavaLampBackground />
        </div>
        <ThemeProvider attribute="class" initialTheme={initialTheme ?? undefined}>
          <TopBar />
          <div className="min-h-svh bg-background/65 backdrop-blur-xl">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
