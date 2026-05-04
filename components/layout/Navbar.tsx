"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
    { name: "الرئيسية", href: "/#", id: "home" },
    { name: "من نحن", href: "/#about", id: "about" },
    { name: "خدماتنا", href: "/#services", id: "services" },
    { name: "المدونة", href: "/#blog", id: "blog" },
    { name: "اتصل بنا", href: "/contact", id: "contact" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        if (pathname !== "/") return;

        const observerOptions = {
            root: null,
            rootMargin: "-20% 0px -70% 0px",
            threshold: 0
        };

        const observerCallback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        // Sections to observe
        const sections = ["about", "services", "blog"];
        sections.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        // Special case for home (top of page)
        const handleScroll = () => {
            if (window.scrollY < 100) {
                setActiveSection("home");
            }
        };
        window.addEventListener("scroll", handleScroll);

        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", handleScroll);
        };
    }, [pathname]);

    return (
        <nav className="flex items-center">
            <ul className="flex items-center gap-8 text-sm font-medium">
                {navLinks.map((link) => {
                    const isInternal = link.href.startsWith("/#");
                    const isActive = pathname === "/"
                        ? (isInternal && activeSection === link.id)
                        : pathname === link.href;

                    return (
                        <li key={link.name}>
                            <Link
                                href={link.href}
                                className={`transition-soft relative py-2 group ${isActive
                                    ? "text-brand-gold"
                                    : "text-[var(--foreground)] hover:text-brand-gold"
                                    }`}
                            >
                                {link.name}
                                {/* Underline - Always present for active, shows on hover for others */}
                                <span className={`absolute bottom-0 right-0 h-0.5 bg-brand-gold rounded-full transition-all duration-300 ${isActive
                                    ? "w-full"
                                    : "w-0 group-hover:w-full"
                                    }`} />
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
