import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Menu from "@/components/controls/menu";
import PortfolioExperience from "@/components/page/portfolio-experience";
import Contact from "@/views/contact";
import SplashBackdrop from "@/components/theme/splash-backdrop";
import { ThemeProvider } from "@/components/theme/theme-provider"
import { ContentProvider } from "@/components/content/content-provider";
import { getCachedSiteSettings } from "@/sanity/lib/getCachedSiteSettings";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getCachedSiteSettings();

  return {
    title: settings.title,
    description: settings.description,
    icons: '/favicon.svg'
  };
}
 
export default async function RootLayout({ children }:  Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getCachedSiteSettings();

  return (
      <html lang="en" className="lg:has-[[data-section-scroll]]:snap-y lg:has-[[data-section-scroll]]:snap-mandatory lg:has-[[data-section-scroll]]:scrollbar-hidden" suppressHydrationWarning>
        <head />
        <body className={`${inter.className} ${inter.variable}`}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
          >
            <SplashBackdrop />
            <div className="relative z-10">
              <ContentProvider dictionary={settings.dictionary}>
                <PortfolioExperience contact={<Contact dictionary={settings.dictionary} simplified />}>
                  <Menu />
                  {children}
                </PortfolioExperience>
              </ContentProvider>
            </div>
          </ThemeProvider>
        </body>
      </html>
  )
}
