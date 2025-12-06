import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GoToTop from "@/components/GoToTop";

export const metadata: Metadata = {
    title: "A.S Online - Internet Service Provider",
    description: "Largest Internet Service Provider in Sherpur. Quality broadband internet services for home and business.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased bg-white">
                <Header />
                {children}
                <Footer />
                <GoToTop />
            </body>
        </html>
    );
}