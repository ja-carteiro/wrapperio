import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wrapperio",
  description: "Simple and intuitive interface to interact with Google's Gemini AI. Configure the persona, then ask your question.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
