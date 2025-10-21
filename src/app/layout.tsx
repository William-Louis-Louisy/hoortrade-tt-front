import "./globals.css";
import Providers from "./providers";
import type { Metadata } from "next";
import Logo from "@/components/Logo";
import { Toaster } from "react-hot-toast";
import { Poppins, Quicksand } from "next/font/google";
import Sidebar from "@/components/navigation/Sidebar";
import MobileSidebar from "@/components/navigation/MobileSidebar";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});
const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
});

export const metadata: Metadata = {
  title: "ProManage",
  description: "Generated with passion by @williamlouislouisy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${quicksand.variable}`}>
        <Providers>
          <div className="flex h-screen overflow-hidden">
            <Sidebar />
            <div className="flex flex-1 flex-col min-w-0">
              <header className="flex items-center justify-between p-4 border-b md:hidden flex-shrink-0">
                <MobileSidebar />
                <Logo />
              </header>
              <main className="flex-1 overflow-y-auto">{children}</main>
            </div>
          </div>
          <Toaster
            position="top-center"
            toastOptions={{
              className: "",
              duration: 3000,
              removeDelay: 1000,
              style: {
                background: "#313131",
                color: "#fff",
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
