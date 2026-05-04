"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/components/providers/ThemeProvider";

interface ProcessStep {
    step: number;
    title: string;
    description: string;
}

interface ServiceProcessProps {
    process: ProcessStep[];
}

export default function ServiceProcess({ process }: ServiceProcessProps) {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <section className={`py-20 ${isDark ? "bg-[var(--background)]" : "bg-gray-50/50"}`}>
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <h2 className={`text-3xl font-bold mb-12 text-center ${isDark ? "text-white" : "text-brand-blue"}`}>
                    خطوات العمل
                </h2>

                <div className="relative max-w-4xl mx-auto">
                    {/* Connection Line */}
                    <div className={`absolute top-8 right-8 md:right-12 w-1 h-[calc(100%-4rem)] ${isDark ? "bg-brand-gold/20" : "bg-brand-blue/20"
                        } hidden md:block`} />

                    {process.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative flex items-start gap-6 md:gap-12 mb-12 last:mb-0"
                        >
                            {/* Step Number */}
                            <div className={`shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold relative z-10 ${isDark
                                    ? "bg-brand-gold text-brand-blue shadow-lg shadow-brand-gold/20"
                                    : "bg-brand-blue text-white shadow-lg"
                                }`}>
                                {step.step}
                            </div>

                            {/* Content */}
                            <div className="flex-1">
                                <h3 className={`text-2xl font-bold mb-3 ${isDark ? "text-white" : "text-brand-blue"}`}>
                                    {step.title}
                                </h3>
                                <p className={`text-lg leading-relaxed ${isDark ? "text-white/70" : "text-gray-600"}`}>
                                    {step.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
