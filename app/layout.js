import "./globals.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export const metadata = {
  title: "Humble Inquiry — Schindler Operational Safety & Quality",
  description:
    "Learn and practice Humble Inquiry: the fine art of drawing someone out. Schindler training app with question bank, the 4Ds, scenario cards and an AI role-play simulator.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
