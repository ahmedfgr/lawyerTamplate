"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTheme } from "../providers/ThemeProvider";

import { services as servicesData, iconMap } from "@/data/services-data";

interface Service {
    id: string;
    slug: string;
    title: string;
    shortDescription: string;
    icon: string;
}

// Map services from data file to component format
const services: Service[] = servicesData.map(service => ({
    id: service.id,
    slug: service.slug,
    title: service.title,
    shortDescription: service.shortDescription,
    icon: service.icon
}));

export default function ServicesSection() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    // Enhanced card design with modern effects
    return (
        <section id="services" className={`py-24 transition-colors duration-500 ${isDark ? "bg-[var(--background)]" : "bg-gray-50/50"}`}>
            <div className="container mx-auto px-6 md:px-12 lg:px-24">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={`text-3xl md:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-brand-blue"}`}
                    >
                        خدماتنا القانونية المتخصصة
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        whileInView={{ opacity: 1, width: "80px" }}
                        viewport={{ once: true }}
                        className="h-1.5 bg-brand-gold mx-auto rounded-full"
                    />
                    <p className={`mt-6 text-lg max-w-2xl mx-auto leading-relaxed ${isDark ? "text-white/70" : "text-gray-600"}`}>
                        نقدم استشارات قانونية متكاملة لضمان حماية حقوقكم ودعم نمو أعمالكم في المملكة العربية السعودية.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => {
                        const IconComponent = iconMap[service.icon];
                        return (
                            <Link key={service.id} href={`/services/${service.slug}`}>
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className={`group relative p-8 rounded-3xl border transition-all duration-500 flex flex-col h-full cursor-pointer overflow-hidden ${isDark
                                        ? "bg-gradient-to-br from-[#1a2f5f]/90 to-[#15244d]/80 border-white/10 hover:border-brand-gold/50 shadow-2xl shadow-black/40 hover:shadow-brand-gold/20"
                                        : "bg-gradient-to-br from-white to-gray-50/50 border-gray-200/60 shadow-lg hover:shadow-2xl hover:-translate-y-2 backdrop-blur-sm"
                                        }`}
                                >
                                    {/* Gradient Overlay on Hover */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/0 via-brand-gold/0 to-brand-gold/0 group-hover:from-brand-gold/5 group-hover:via-brand-gold/3 group-hover:to-transparent transition-all duration-500 rounded-3xl pointer-events-none" />

                                    {/* Decorative Background Pattern */}
                                    <div className="absolute top-0 right-0 p-8 opacity-[0.02] dark:opacity-[0.04] text-brand-gold group-hover:opacity-[0.06] group-hover:scale-110 transition-all duration-500">
                                        {IconComponent && <IconComponent className="w-32 h-32" />}
                                    </div>

                                    {/* Icon Container with Premium Effect */}
                                    <div className={`relative mb-8 w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-500 ${isDark
                                        ? "bg-gradient-to-br from-brand-gold/20 to-brand-gold/10 text-brand-gold group-hover:from-brand-gold group-hover:to-brand-gold/80 group-hover:text-brand-blue group-hover:scale-110 group-hover:rotate-6 shadow-lg shadow-brand-gold/20"
                                        : "bg-gradient-to-br from-brand-blue/10 to-brand-blue/5 text-brand-blue group-hover:from-brand-blue group-hover:to-brand-blue/90 group-hover:text-white group-hover:scale-110 group-hover:rotate-6 shadow-md"
                                        }`}>
                                        {IconComponent && <IconComponent className="w-10 h-10" />}
                                        {/* Glow Effect */}
                                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-gold/0 to-brand-gold/0 group-hover:from-brand-gold/30 group-hover:to-transparent blur-xl transition-all duration-500" />
                                    </div>

                                    {/* Content */}
                                    <h3 className={`relative text-xl font-bold mb-4 leading-tight transition-colors duration-300 ${isDark ? "text-white group-hover:text-brand-gold" : "text-brand-blue group-hover:text-brand-blue/90"}`}>
                                        {service.title}
                                    </h3>

                                    <p className={`relative mb-8 leading-relaxed flex-grow text-sm transition-colors duration-300 ${isDark ? "text-white/70 group-hover:text-white/85" : "text-gray-600 group-hover:text-gray-700"}`}>
                                        {service.shortDescription}
                                    </p>

                                    {/* Call to Action with Arrow Animation */}
                                    <div className="relative inline-flex items-center gap-2 text-brand-gold font-bold group/link transition-all duration-300">
                                        <span className="border-b-2 border-transparent group-hover:border-brand-gold transition-all duration-300">اقرأ المزيد</span>
                                        <span className="text-xl group-hover:translate-x-[-6px] transition-transform duration-300">←</span>
                                    </div>

                                    {/* Premium Border Accent */}
                                    <div className="absolute top-0 left-0 w-1 h-0 bg-gradient-to-b from-brand-gold to-transparent group-hover:h-full transition-all duration-500 rounded-tl-3xl" />
                                </motion.div>
                            </Link>
                        );
                    })}
                </div>

                {/* Bottom CTA or SEO text (optional) */}
                <div className="mt-20 text-center">
                    <p className="text-sm opacity-50 text-[var(--foreground)]">
                        نغطي القضايا التجارية في الرياض، والنزاعات العقارية، وشؤون الأحوال الشخصية في كافة مدن المملكة.
                    </p>
                </div>
            </div>
        </section>
    );
}
