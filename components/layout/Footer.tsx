"use client";

import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import {
    Phone,
    Mail,
    MapPin,
    Linkedin,
    Twitter,
    Instagram,
    ArrowUp
} from "lucide-react";

const quickLinks = [
    { title: "الرئيسية", href: "/" },
    { title: "عن المكتب", href: "/#about" },
    { title: "خدماتنا", href: "/#services" },
    { title: "اتصل بنا", href: "/contact" },
];

const serviceLinks = [
    { title: "القضايا التجارية", href: "/services/commercial-cases" },
    { title: "القضايا العقارية", href: "/services/real-estate-cases" },
    { title: "الأحوال الشخصية", href: "/services/family-cases" },
    { title: "القضايا الجنائية", href: "/services/criminal-cases" },
    { title: "القضايا العمالية", href: "/services/labor-cases" },
    { title: "القضايا الإدارية", href: "/services/administrative-cases" },
];

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="bg-brand-blue dark:bg-black/40 pt-16 pb-8 text-white transition-colors duration-500 border-t border-brand-gold/10">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Column 1: Logo & About */}
                    <div className="flex flex-col gap-6">
                        <Logo />
                        <p className="text-white/70 leading-relaxed text-sm">
                            مكتب المحامية آلاء ماهر عبدالله الرشيدي هو مكتب قانوني رائد في المملكة العربية السعودية، متخصص في تقديم الحلول الوقائية والاستشارات القانونية المتميزة للشركات والمنشآت.
                        </p>
                        <div className="flex gap-4 mt-2">
                            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-blue transition-all duration-300">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-blue transition-all duration-300">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-blue transition-all duration-300">
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="text-brand-gold font-bold text-lg mb-6 border-r-4 border-brand-gold pr-3">روابط سريعة</h4>
                        <ul className="flex flex-col gap-4">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <Link href={link.href} className="text-white/70 hover:text-brand-gold transition-colors duration-300 flex items-center gap-2">
                                        <span className="text-brand-gold opacity-50">›</span>
                                        {link.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Services */}
                    <div>
                        <h4 className="text-brand-gold font-bold text-lg mb-6 border-r-4 border-brand-gold pr-3">خدماتنا</h4>
                        <ul className="flex flex-col gap-4">
                            {serviceLinks.map((link, index) => (
                                <li key={index}>
                                    <Link href={link.href} className="text-white/70 hover:text-brand-gold transition-colors duration-300 flex items-center gap-2">
                                        <span className="text-brand-gold opacity-50">›</span>
                                        {link.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact */}
                    <div>
                        <h4 className="text-brand-gold font-bold text-lg mb-6 border-r-4 border-brand-gold pr-3">معلومات الاتصال</h4>
                        <div className="flex flex-col gap-5 text-white/70">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-5 h-5 text-brand-gold flex-shrink-0 mt-1" />
                                <span className="text-sm">جدة, الــمملكة الــعربية الــسعودية</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <Phone className="w-5 h-5 text-brand-gold flex-shrink-0" />
                                <span className="text-sm" dir="ltr">+966 59 881 7394</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <Mail className="w-5 h-5 text-brand-gold flex-shrink-0" />
                                <span className="text-sm">AlAARASHIDI1995@GMAIL.COM</span>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-white/40 text-sm text-center md:text-right">
                        © {new Date().getFullYear()} جميع الحقوق محفوظة لمكتب المحامية آلاء الرشيدي.
                    </p>
                    <div className="flex gap-6 text-xs text-white/30">
                        <Link href="/privacy" className="hover:text-brand-gold transition-colors">سياسة الخصوصية</Link>
                        <Link href="/terms" className="hover:text-brand-gold transition-colors">شروط الاستخدام</Link>
                    </div>
                    <button
                        onClick={scrollToTop}
                        className="w-12 h-12 bg-white/5 hover:bg-brand-gold hover:text-brand-blue rounded-full flex items-center justify-center transition-all duration-300 group shadow-lg"
                        aria-label="Scroll to top"
                    >
                        <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>
            </div>
        </footer>
    );
}
