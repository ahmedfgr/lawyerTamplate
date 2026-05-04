"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, ArrowLeft } from "lucide-react";

export default function CTASection() {
    return (
        <section className="py-12 bg-[var(--background)] transition-colors duration-500 overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative overflow-hidden rounded-2xl bg-brand-blue dark:bg-brand-gold/10 p-8 md:p-12 text-center"
                >
                    {/* Background Decorative Circles */}
                    <div className="absolute top-0 right-0 w-48 h-48 bg-brand-gold/10 rounded-full blur-2xl -mr-24 -mt-24" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl -ml-24 -mb-24" />

                    <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
                        <div className="mb-4 w-12 h-12 bg-brand-gold/20 rounded-xl flex items-center justify-center text-brand-gold">
                            <Calendar className="w-6 h-6" />
                        </div>

                        <h2 className="text-xl md:text-3xl font-bold text-white dark:text-brand-gold mb-4 leading-tight">
                            جاهز لحماية أعمالك؟ لنبدأ اليوم بخطوة واثقة
                        </h2>

                        <p className="text-base md:text-lg text-white/80 dark:text-white/70 mb-8 leading-relaxed">
                            احجز استشارتك القانونية الآن مع فريق متخصص يضمن لك الأمان القانوني والنمو المستدام لمشروعك.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/contact" className="w-full sm:w-auto">
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-8 py-4 bg-brand-gold text-brand-blue rounded-full text-lg font-bold shadow-lg shadow-brand-gold/20 hover:bg-white hover:text-brand-blue transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    <ArrowLeft className="w-5 h-5" />
                                    اطلب استشارة الآن
                                </motion.div>
                            </Link>

                            <Link href="/contact" className="w-full sm:w-auto">
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-8 py-4 border-2 border-white/30 text-white rounded-full text-lg font-bold hover:bg-white/10 transition-all duration-300 flex items-center justify-center cursor-pointer"
                                >
                                    تواصل معنا الآن
                                </motion.div>
                            </Link>
                        </div>

                        <p className="mt-6 text-white/40 text-xs">
                            * نرد على جميع الاستفسارات خلال أقل من 24 ساعة عمل.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
