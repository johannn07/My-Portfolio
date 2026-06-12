import type { Metadata } from "next";
import '@fortawesome/fontawesome-free/css/all.min.css';
import './globals.css';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Johan – Portfolio",
  description: "Aspiring Full Stack & Game Developer based in Cebu, Philippines.",
  openGraph: {
    title: "Johan – Portfolio",
    description: "Aspiring Full Stack & Game Developer based in Cebu, Philippines.",
    url: "https://yoursite.com",
    siteName: "Johan",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
