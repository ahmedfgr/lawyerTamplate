"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface FAQ {
    question: string;
    answer: string;
}

interface ServiceFAQProps {
    faqs: FAQ[];
}

export default function ServiceFAQ({ faqs }: ServiceFAQProps) {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="py-12">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <h2 className={`text-3xl font-bold mb-8 ${isDark ? "text-white" : "text-brand-blue"}`}>
                    الأسئلة الشائعة
                </h2>

                <div className="max-w-3xl space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`rounded-2xl border overflow-hidden ${isDark
                                    ? "bg-brand-blue/40 border-white/5"
                                    : "bg-white border-gray-100 shadow-sm"
                                }`}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full p-6 flex items-center justify-between gap-4 text-right transition-colors hover:bg-brand-gold/5"
                            >
                                <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-brand-blue"}`}>
                                    {faq.question}
                                </h3>
                                <ChevronDown
                                    className={`w-5 h-5 text-brand-gold shrink-0 transition-transform ${openIndex === index ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-6">
                                            <p className={`text-lg leading-relaxed ${isDark ? "text-white/70" : "text-gray-600"}`}>
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
