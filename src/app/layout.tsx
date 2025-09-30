// app/layout.tsx
import "./globals.css";

export const metadata = {
  title: "Ali Ahmad Toys — Toy Store",
  description: "A modern toy store demo built with Next.js 15 & Tailwind (no extra packages).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
