import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);


import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
export const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Dragon News",
  description: "Your one-stop shop for the latest news and updates.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    data-theme="light"
      className={` h-full antialiased`}
    >
      <body className={`${poppins.className} min-h-full bg-background text-foreground container mx-auto px-10 `}>
        <Providers>
          {children}
        </Providers>  
      </body>
    </html>
  );
}
