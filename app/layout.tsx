import type { Metadata } from "next";
import "../styles.css";

export const metadata: Metadata = {
  title: "Borel Creative Services | Exclusive Leads for Houston Remodeling Contractors",
  description:
    "Exclusive pay-per-lead homeowner inquiries for Houston flooring, bathroom, and kitchen remodelers. No monthly retainers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
