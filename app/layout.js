import "./globals.css";

export const metadata = {
  title: "Maurício, Lidilene, Euler e Jake",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
