import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://campusconnect.example"),
  title: "CampusConnect — The Intelligent Campus Operating System",
  description: "One campus. One intelligent operating system.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "CampusConnect",
    description: "Connecting spaces, people, and intelligence.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
