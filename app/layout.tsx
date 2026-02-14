import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Dr. Maya Reynolds, PsyD",
  description: "Licensed Clinical Psychologist in Santa Monica, CA",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
