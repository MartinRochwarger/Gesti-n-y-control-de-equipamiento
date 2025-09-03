import "./globals.css";
import Link from "next/link";

export const metadata = { title: "ORT Equipamiento" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <nav style={{ borderBottom: "1px solid #eee", padding: 12, marginBottom: 16 }}>
          <Link href="/">Inicio</Link>{" | "}
          <Link href="/inventario">Inventario</Link>{" | "}
          <Link href="/reservas">Reservas</Link>{" | "}
          <Link href="/qr">QR</Link>{" | "}
          <Link href="/login">Login</Link>
        </nav>
        <main style={{ maxWidth: 1200, margin: "0 auto", padding: 16 }}>{children}</main>
      </body>
    </html>
  );
}