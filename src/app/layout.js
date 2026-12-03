
import "./globals.css";
import { Poppins, Nunito } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://website-panti-asuhan.vercel.app"),

  title: "Panti Asuhan Harapan Remaja | Website Resmi",

  description:
    "Website resmi Panti Asuhan Harapan Remaja. Informasi profil, visi dan misi, kegiatan anak-anak, galeri, dan donasi.",

  keywords: [
    "Panti Asuhan Harapan Remaja",
    "Panti Asuhan",
    "Profil Panti Asuhan",
    "Donasi Panti Asuhan",
    "Kegiatan Anak Panti",
  ],

  verification: {
    google: "kpt02MgEJOQfcOq6xexhPHb0LYUUhcHg1D2hazdk_PU",
  },

  icons: {
    icon: "/images/logo-panti.png",
    shortcut: "/images/logo-panti.png",
    apple: "/images/logo-panti.png",
  },

  openGraph: {
    title: "Panti Asuhan Harapan Remaja",
    description:
      "Website resmi Panti Asuhan Harapan Remaja. Kenali profil, kegiatan, dan informasi donasi kami.",
    url: "https://website-panti-asuhan.vercel.app",
    siteName: "Panti Asuhan Harapan Remaja",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${poppins.variable} ${nunito.variable}`}>
        {children}
      </body>
    </html>
  );
}
