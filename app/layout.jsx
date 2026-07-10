import "./globals.css";

export const metadata = {
  title: "Home Page",
  description: "Next.js app with JavaScript and Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
