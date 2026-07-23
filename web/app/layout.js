import "./globals.css";

export const metadata = {
  title: "Orbit",
  description: "Curated live-sale events.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
