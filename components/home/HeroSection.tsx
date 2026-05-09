"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { useTheme } from "../providers/ThemeProvider";

export default function HeroSection() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <section className="relative min-h-[100vh] pt-[var(--header-height)] flex items-center bg-[var(--background)] transition-colors duration-500 overflow-hidden py-20 lg:py-32">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                {/* Fallback gradient since image generation failed */}
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-[var(--background)]/90 to-[var(--background)]/80 z-10" />
            </div>

            <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-20 pt-24 lg:pt-12">
                <div className="flex flex-col-reverse lg:flex-row-reverse items-center gap-12 lg:gap-20">

                    {/* Text Content (Left on Desktop via flex-row-reverse) */}
                    <div className="w-full lg:w-1/2 text-center lg:text-right">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 ${isDark ? "text-white" : "text-brand-blue"}`}
                        >
                            مكتبكم القانوني الموثوق <br />
                            <span className="text-brand-gold">للاستشارات القانونية المتخصصة</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className={`text-lg md:text-xl mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed ${isDark ? "text-white/80" : "text-brand-blue/80"}`}
                        >
                            خبرة في تقديم الحلول القانونية المبتكرة والدفاع عن حقوق موكلينا بكل احترافية وأمانة.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                        >
                            <Link
                                href="/contact"
                                className="bg-brand-gold text-brand-blue px-8 py-4 rounded-lg font-bold text-lg hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                                data-analytics="hero-cta-primary"
                            >
                                احجز استشارة مجانية
                            </Link>
                            <Link
                                href="#services"
                                className="border-2 border-brand-gold text-brand-gold px-8 py-4 rounded-lg font-bold text-lg hover:bg-brand-gold hover:text-white transition-all duration-300 transform hover:-translate-y-1"
                                data-analytics="hero-cta-secondary"
                            >
                                تعرف على خدماتنا
                            </Link>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                        >
                            {/* <TrustBar /> */}
                        </motion.div>
                    </div>

                    {/* Hero Image (Right on Desktop via flex-row-reverse) */}
                    <div className="w-full lg:w-1/2 relative h-[400px] lg:h-[600px] mb-8 lg:mb-0">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-brand-gold/30"
                        >
                            <Image
                                src="/hero.png"
                                alt="مكتب المحاماة - استشارات قانونية احترافية"
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover object-left"
                                priority
                            />
                            {/* Overlay gradient for better text contrast if needed */}
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/20 to-transparent" />
                        </motion.div>
                        {/* Decorative Elements */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-gold/20 rounded-full blur-3xl" />
                        <div className="absolute -top-6 -left-6 w-40 h-40 bg-brand-blue/40 rounded-full blur-3xl" />
                    </div>
                </div>
            </div>
        </section>
    );
}
