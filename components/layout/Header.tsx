"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Logo from "./Logo";
import Navbar from "./Navbar";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "../providers/ThemeProvider";

export default function Header() {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();

    // Check if we are on a blog page
    const isBlogMain = pathname === "/blog";
    const isBlogDetail = pathname?.startsWith("/blog/") && pathname?.split("/").filter(Boolean).length > 1;

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-soft duration-500 ${isScrolled
                ? "bg-[var(--background)] py-3 shadow-lg border-b border-brand-gold/10"
                : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-6 md:px-12 lg:px-24 flex items-center justify-between">
                {/* Logo (Left in RTL) */}
                <div className="flex-shrink-0">
                    <Logo />
                </div>

                {isBlogDetail || isBlogMain ? (
                    <div className="flex items-center gap-6">
                        <Link
                            href={isBlogDetail ? "/blog" : "/"}
                            className={`text-sm font-bold text-brand-gold transition-colors flex items-center gap-2 ${isDark ? "hover:text-white" : "hover:text-brand-blue"
                                }`}
                        >
                            <span className="hidden md:inline">
                                {isBlogDetail ? "العودة للمدونة" : "العودة للرئيسية"}
                            </span>
                            <span className="md:hidden">
                                {isBlogDetail ? "المدونة" : "الرئيسية"}
                            </span>
                            <ArrowRight className="w-4 h-4 rotate-180" />
                        </Link>
                        <ThemeToggle />
                    </div>
                ) : (
                    <>
                        {/* Desktop Navigation (Centered) */}
                        <div className="hidden md:absolute md:left-1/2 md:-translate-x-1/2 md:flex items-center">
                            <Navbar />
                        </div>

                        {/* Right Actions */}
                        <div className="hidden md:flex items-center gap-6">
                            <ThemeToggle />
                            <Link
                                href="/contact"
                                className="bg-brand-blue text-white dark:bg-brand-gold dark:text-brand-blue px-6 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 hover:bg-brand-gold hover:text-brand-blue dark:hover:bg-white dark:hover:text-brand-blue shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                                احجز استشارة مجانية
                            </Link>
                        </div>

                        {/* Mobile Navigation */}
                        <div className="flex items-center gap-4 md:hidden">
                            <ThemeToggle />
                            <MobileMenu />
                        </div>
                    </>
                )}
            </div>
        </header>
    );
}
