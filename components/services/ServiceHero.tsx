"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { iconMap } from "@/data/services-data";

interface ServiceHeroProps {
    title: string;
    description: string;
    icon: string;
}

export default function ServiceHero({ title, description, icon }: ServiceHeroProps) {
    const IconComponent = iconMap[icon];

    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-gold/5 -skew-x-12 transform origin-top-right -z-10" />
            <div className="absolute bottom-0 left-0 w-1/3 h-2/3 bg-brand-blue/5 skew-x-12 transform origin-bottom-left -z-10" />

            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                {/* Breadcrumbs */}
                <nav className="flex items-center gap-2 text-sm font-medium mb-8">
                    <Link href="/" className="text-gray-500 hover:text-brand-gold transition-colors">
                        الرئيسية
                    </Link>
                    <ChevronLeft className="w-4 h-4 text-gray-400" />
                    <Link href="/#services" className="text-gray-500 hover:text-brand-gold transition-colors">
                        الخدمات
                    </Link>
                    <ChevronLeft className="w-4 h-4 text-gray-400" />
                    <span className="text-brand-gold">{title}</span>
                </nav>

                <div className="flex flex-col lg:flex-row items-start gap-12">
                    {/* Icon */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-24 h-24 rounded-3xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0"
                    >
                        {IconComponent && <IconComponent className="w-12 h-12" />}
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--foreground)] mb-6 leading-tight"
                        >
                            {title}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-lg md:text-xl text-[var(--foreground)]/70 leading-relaxed"
                        >
                            {description}
                        </motion.p>
                    </div>
                </div>
            </div>
        </section>
    );
}
