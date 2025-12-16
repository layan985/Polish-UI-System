import type { Metadata } from "next";
import { ToastProvider } from "@/src/components/ui/Toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "Polish UI System",
  description: "Reusable components for dashboards and SaaS products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}

