"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function ContactHero() {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-gold/5 -skew-x-12 transform origin-top-right -z-10" />
            <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-brand-blue/5 skew-x-12 transform origin-bottom-left -z-10" />

            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <div className="max-w-3xl">
                    {/* Breadcrumbs */}
                    <nav className="flex items-center gap-2 text-sm font-medium mb-6">
                        <Link href="/" className="text-gray-500 hover:text-brand-gold transition-colors">
                            الرئيسية
                        </Link>
                        <ChevronLeft className="w-4 h-4 text-gray-400" />
                        <span className="text-brand-gold">تواصل معنا</span>
                    </nav>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--foreground)] mb-6 leading-tight"
                    >
                        نحن هنا <span className="text-brand-gold">لخدمتكم</span> والإجابة على استفساراتكم
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg md:text-xl text-[var(--foreground)]/70 mb-8 leading-relaxed"
                    >
                        فريقنا القانوني جاهز لتقديم المشورة والدعم. تواصل معنا عبر القنوات المتاحة أدناه أو قم بتعبئة النموذج وسنعاود الاتصال بك في أقرب وقت.
                    </motion.p>
                </div>
            </div>
        </section>
    );
}
