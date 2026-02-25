import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MotionInit from "./components/MotionInit";

export const metadata = {
  title: "Lawizer — Find the Right Lawyer",
  description: "Connect with verified, top-rated attorneys. Filter by practice area, location, and budget.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#02020a] text-[#e8e8f0] antialiased noise-overlay">
        <MotionInit />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
