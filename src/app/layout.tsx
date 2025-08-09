import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TriviaProvider } from "./context/TriviaContext";
import Header from "./Header";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <TriviaProvider>
          <Header />
          <main>{children}</main>
        </TriviaProvider>
      </body>
    </html>
  )
}