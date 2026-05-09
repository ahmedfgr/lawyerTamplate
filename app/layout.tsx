import { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import PageTransition from "@/components/layout/PageTransition";
import { Suspense } from "react";
import Loading from "./loading";

const tajawal = Tajawal({
    subsets: ["arabic"],
    weight: ["300", "400", "500", "700"],
    variable: "--font-tajawal",
});

export const metadata: Metadata = {
    title: "مكتب المحامية آلاء الرشيدي | استشارات قانونية متخصصة",
    description: "نقدم حلولاً قانونية مبتكرة وندافع عن حقوقكم بكل احترافية وأمانة في المملكة العربية السعودية.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ar" dir="rtl" suppressHydrationWarning>
            <body className={`${tajawal.className} antialiased`} suppressHydrationWarning>
                <ThemeProvider>
                    <Header />
                    <main className="min-h-screen">
                        <Suspense fallback={<Loading />}>
                            <PageTransition>
                                {children}
                            </PageTransition>
                        </Suspense>
                    </main>
                    <Footer />
                </ThemeProvider>
            </body>
        </html>
    );
}
