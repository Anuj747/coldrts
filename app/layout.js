import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata = {
  metadataBase: new URL("https://coldrts.vercel.app"),
  title: {
    default: "Coldrts Animation Studio",
    template: "%s | Coldrts Animation Studio",
  },
  verification: {
    google: "NAtfabCyv15JRVBAe5BwNc_NdRwOsf1aEpg-Y2YK05g",
  },
  description: "Coldrts is an independent animation studio focused on original storytelling, stylized worlds, and cinematic visual experiences.",
  keywords: ["animation studio", "2D animation", "3D animation", "independent filmmakers", "Veer Samman", "character design", "storytelling", "visual arts", "digital art", "Coldrts"],
  authors: [{ name: "Prasad Lembhe" }, { name: "Anuj Arke" }],
  openGraph: {
    title: "Coldrts Animation Studio",
    description: "Coldrts is an independent animation studio focused on original storytelling, stylized worlds, and cinematic visual experiences.",
    url: "https://coldrts.vercel.app",
    siteName: "Coldrts Animation Studio",
    images: [
      {
        url: "/assets/Veer_samman_Poster.png",
        width: 1200,
        height: 630,
        alt: "Coldrts Animation Studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coldrts Animation Studio",
    description: "Coldrts is an independent animation studio focused on original storytelling, stylized worlds, and cinematic visual experiences.",
    images: ["/assets/Veer_samman_Poster.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} antialiased`}>
      <body className="min-h-screen bg-black text-white font-sans flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
