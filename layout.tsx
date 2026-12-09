import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Veloria Watches | Time, Elevated",
  description: "Discover timeless watches for him and her. Free delivery and cash on delivery across Pakistan."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
