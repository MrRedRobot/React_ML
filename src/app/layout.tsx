import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mercado Libre FRONTEND",
  description: "Mercado Libre FrontEnd App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="flex h-16 bg-yellow-300">
          <form action="/items" className="m-auto flex max-w-screen-lg flex-1 gap-4 px-4">
            <Link href="/" className="text-blue-900">
              Mercado Libre
            </Link>
            <input className="h-8 flex-1 px-2 bg-white text-black" name="search" type="text"/>
            <button className="bg-gray-300 px-2 py-1 text-slate-700" type="submit">Buscar</button>
          </form>
        </header>
        <main className="m-auto max-w-screen-lg p-4">
          {children}
        </main>
      </body>
    </html>
  );
}
