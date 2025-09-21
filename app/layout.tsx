import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

const inter = Quicksand({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Chirag Soni - Full Stack Developer | Portfolio",
  description:
    "Chirag Soni is a passionate Full Stack Developer specializing in MERN stack and React Native development. Explore my projects, experience, and skills in modern web development.",
  keywords:
    "Chirag Soni, Full Stack Developer, MERN Stack, React Native, JavaScript, Node.js, MongoDB, React.js, Web Developer, Software Engineer, Portfolio",
  authors: [{ name: "Chirag Soni" }],
  creator: "Chirag Soni",
  publisher: "Chirag Soni",
  openGraph: {
    title: "Chirag Soni - Full Stack Developer",
    description:
      "Passionate Full Stack Developer specializing in MERN stack and React Native development",
    url: "https://chirag-soni.dev",
    siteName: "Chirag Soni Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Chirag Soni - Full Stack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chirag Soni - Full Stack Developer",
    description:
      "Passionate Full Stack Developer specializing in MERN stack and React Native development",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://chirag-soni.dev" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta
          name="description"
          content="Chirag Soni - Full Stack Developer & Software Engineer specializing in MERN stack, React Native, and modern web technologies."
        />
        <meta
          name="keywords"
          content="Chirag Soni, Full Stack Developer, MERN Stack, React Native, Software Engineer, JavaScript, Node.js, MongoDB"
        />
        <meta name="author" content="Chirag Soni" />
        <meta
          property="og:title"
          content="Chirag Soni - Full Stack Developer"
        />
        <meta
          property="og:description"
          content="MCA graduate with expertise in MERN stack and React Native development. Building innovative web and mobile applications."
        />
        <meta property="og:type" content="website" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <title>Chirag Soni - Full Stack Developer</title>
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
