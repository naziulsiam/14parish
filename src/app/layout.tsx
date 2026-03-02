import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "14 Parish | Authentic Jamaican Restaurant in Brixton, London",
  description: "A modern taste of Jamaica from the Heart of Brixton. Serving fresh Jamaican cuisine with our famous mouth-watering Jerk chicken, Curry Goat, Oxtail and more. Order online for delivery or collection.",
  keywords: ["Jamaican restaurant", "Brixton", "London", "Caribbean food", "Jerk chicken", "Curry goat", "Oxtail", "Ackee and saltfish", "Halal", "Delivery"],
  authors: [{ name: "14 Parish" }],
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "14 Parish | Authentic Jamaican Restaurant",
    description: "A modern taste of Jamaica from the Heart of Brixton. Fresh Jamaican cuisine with famous Jerk chicken, Curry Goat, Oxtail and more.",
    url: "https://www.14parish.co.uk",
    siteName: "14 Parish",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "14 Parish | Authentic Jamaican Restaurant",
    description: "A modern taste of Jamaica from the Heart of Brixton",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${poppins.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
