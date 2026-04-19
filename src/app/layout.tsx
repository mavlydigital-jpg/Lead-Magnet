import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Free Growth Plan for Kitchen & Bath Remodelers | Mavly Solutions",
  description: "Get a personalized growth plan showing exactly how to fill your calendar with qualified remodeling projects every month.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
}
