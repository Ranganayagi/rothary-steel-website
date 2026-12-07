import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Rothary Steel Tech Engineering",
  description:
    "Professional steel fabrication, welding works, awning, roofing, safety grills, safety doors, stainless steel works, stair railings, structural steel and custom metal fabrication services across Malaysia.",

  keywords: [
    "steel fabrication malaysia",
    "welding contractor",
    "awning contractor",
    "main gate contractor",
    "safety grill",
    "safety door",
    "stainless steel work",
    "stair railing",
    "roof extension",
    "structural steel",
    "metal fabrication",
    "Rothary Steel Tech Engineering",
    "Teluk Intan",
    "Perak",
  ],

  authors: [{ name: "Rothary Steel Tech Engineering" }],

  openGraph: {
    title: "Rothary Steel Tech Engineering",
    description:
      "Steel fabrication, welding, awning, gates, safety grills, stainless steel works and structural steel solutions across Malaysia.",
    url: "https://rothary-steel-website.vercel.app",
    siteName: "Rothary Steel Tech Engineering",
    locale: "en_MY",
    type: "website",
  },

  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
