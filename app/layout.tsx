import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Burnout Risk Analyzer",
  description: "Track work and stress levels",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen">
        <Navbar />
        {children}
      </body>
    </html>
  );
}