import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import Header from "./components/Header";
import Footer from "./components/Footer";
import GenieChatBot from "./components//GenieChatBot";
import Providers from "./providers";
import Cursor from "./components/Cursor";
import VisitTracker from "./VisitTracker";
import "./globals.scss";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Iliyaz Ahmed — Full-Stack Software Engineer",
    template: "%s — Iliyaz Ahmed",
  },
  description:
    "Portfolio of Iliyaz Ahmed Shaik, a full-stack software engineer with 7+ years building scalable web applications and dependable digital products.",
  icons: {
    icon: "data:image/svg+xml,<svg viewBox='0 0 100 100'><text y='.9em' font-size='90'>🙃</text></svg>",
  },
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" className={`${inter.variable} ${firaCode.variable}`}>
      <body>
        <Providers>
          <Cursor />
          <Header />
          {children}
          <Footer />
          <GenieChatBot />
          <VisitTracker />
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
