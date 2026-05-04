"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    const [prevPathname, setPrevPathname] = useState(pathname);

    // Close menu when route changes
    if (pathname !== prevPathname) {
        setPrevPathname(pathname);
        setIsOpen(false);
    }

    // Prevent scrolling when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [isOpen]);

    const navLinks = [
        { name: "الرئيسية", href: "/#" },
        { name: "من نحن", href: "/#about" },
        { name: "خدماتنا", href: "/#services" },
        { name: "المدونة", href: "/#blog" },
        { name: "اتصل بنا", href: "/contact" },
    ];

    return (
        <div className="md:hidden">
            {/* Hamburger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative z-50 p-2 text-[var(--foreground)] focus:outline-none transition-colors duration-300"
                aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
            >
                <div className="w-6 h-5 flex flex-col justify-between overflow-hidden">
                    <span
                        className={`w-full h-0.5 bg-current transition-soft origin-left ${isOpen ? "rotate-45" : ""
                            }`}
                    />
                    <span
                        className={`w-full h-0.5 bg-current transition-soft ${isOpen ? "-translate-x-full opacity-0" : ""
                            }`}
                    />
                    <span
                        className={`w-full h-0.5 bg-current transition-soft origin-left ${isOpen ? "-rotate-45" : ""
                            }`}
                    />
                </div>
            </button>

            {/* Fullscreen Overlay */}
            <div
                className={`fixed top-0 left-0 w-full h-screen z-40 bg-[var(--background)] transition-all duration-500 overflow-y-auto ${isOpen ? "translate-y-0 opacity-100 pointer-events-auto" : "-translate-y-full opacity-0 pointer-events-none"
                    }`}
            >
                <div className="flex flex-col items-center justify-center h-full gap-8 p-6 py-20 text-center">
                    <ul className="flex flex-col gap-6 text-2xl font-bold text-[var(--foreground)]">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={`transition-soft ${pathname === link.href ? "text-brand-gold" : "hover:text-brand-gold"
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <Link
                        href="/book-consultation"
                        className="w-full max-w-xs bg-brand-blue text-white py-4 rounded-lg text-lg font-bold transition-soft hover:bg-brand-gold hover:text-brand-blue"
                    >
                        احجز استشارة مجانية
                    </Link>

                    <div className="mt-10 pt-10 border-t border-gray-100 w-full flex flex-col gap-4 text-sm text-gray-500">
                        <p>ساعات العمل: الأحد - الخميس | 9 ص - 5 م</p>
                        <p>الهاتف: +966 00 000 0000</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
