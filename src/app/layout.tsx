import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <Navbar />

        {/* Page Content */}
        <main className="flex-grow px-6 py-10">
          {children}
        </main>

        {/* Footer always at bottom */}
        <Footer />
      </body>
    </html>
  );
}
