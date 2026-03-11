import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "동쇼핑몰",
  description: "Next.js + NestJS 쇼핑몰",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col">
        <header className="bg-primary text-white shadow">
          <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold">
              동쇼핑몰
            </Link>
            <div className="flex gap-6">
              <Link href="/products" className="hover:underline">
                상품목록
              </Link>
              <Link href="/cart" className="hover:underline">
                장바구니
              </Link>
              <Link href="/orders" className="hover:underline">
                주문내역
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-1 container mx-auto px-4 py-8">{children}</main>
        <footer className="bg-gray-800 text-white py-6 text-center">
          <p>© 동쇼핑몰. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
