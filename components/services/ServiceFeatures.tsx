"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface ServiceFeaturesProps {
    features: string[];
}

export default function ServiceFeatures({ features }: ServiceFeaturesProps) {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <section className="py-12">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <h2 className={`text-3xl font-bold mb-8 ${isDark ? "text-white" : "text-brand-blue"}`}>
                    ما نقدمه لك
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`flex items-start gap-4 p-6 rounded-2xl border transition-all duration-300 ${isDark
                                    ? "bg-brand-blue/40 border-white/5 hover:border-brand-gold/30"
                                    : "bg-white border-gray-100 shadow-sm hover:shadow-md"
                                }`}
                        >
                            <CheckCircle2 className="w-6 h-6 text-brand-gold shrink-0 mt-1" />
                            <p className={`text-lg font-medium ${isDark ? "text-white" : "text-brand-blue"}`}>
                                {feature}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
