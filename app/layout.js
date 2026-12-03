import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const head = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-head",
});
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-body" });

const title = "Aiden's HVAC Studies";
const description =
  "Interactive HVAC wiring diagrams, quizzes and a free thermostat terminal cheat sheet from an independent learner.";

export const metadata = {
  // Change to the real domain when deployed
  metadataBase: new URL("https://aidens-site.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/images/hvac-systems.jpg", width: 1080, height: 1080 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/hvac-systems.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${head.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
