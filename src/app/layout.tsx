import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HardWhere 3D Workstation — Hardware & IT Diagnostics",
  description:
    "Interactive 3D PC hardware & IT infrastructure visualizer with live component inspection and troubleshooting checklists.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-studio-950 text-hud-text font-sans selection:bg-accent-cyan/20 selection:text-accent-cyan flex flex-col">
        {children}
      </body>
    </html>
  );
}
