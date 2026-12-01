import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rama Decor | Event Décor & Styling",
  description: "Thoughtful event decoration for weddings, birthdays, corporate events, and every celebration in between.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
