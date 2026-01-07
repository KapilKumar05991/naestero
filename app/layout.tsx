import type { Metadata } from "next";
import localFont from 'next/font/local'
// import { Geist, Geist_Mono,Space_Grotesk } from "next/font/google";
import "./globals.css";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar/navbar";
import { ThemeProvider } from "@/components/theme-provider";

// const spaceGrotesk = Space_Grotesk({
//   variable: "--font-space-grotesk",
//   subsets: ["latin"],
//   weight: ["300", "400", "500", "600", "700"],
// });

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

const spaceGrotesk = localFont({
  src: '../public/fonts/SpaceGrotesk-VariableFont_wght.ttf',
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Naestero",
  description: "India’s No 1 Ai based Local Search Engine"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.className} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <header className="fixed top-0 w-full z-1">
            <Navbar />
          </header>
          <main className="container mx-auto mt-20">
            {children}
          </main>
          <footer className="p-4 md:p-12 bg-black text-white">
            <Footer/>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}