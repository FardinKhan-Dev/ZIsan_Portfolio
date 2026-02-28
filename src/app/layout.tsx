
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Preloader } from "@/components/ui/Preloader";
import { CustomCursor } from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  title: 'Mirza Zisan | Interior Designer in Kolkata',
  description: 'Personal portfolio of Mirza Zisan, an Interior Designer based in Kolkata, specializing in luxury residential and commercial spaces.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
        <div className="noise-overlay" />
        <Preloader />
        <CustomCursor />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
