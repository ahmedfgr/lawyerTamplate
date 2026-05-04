"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

const contactDetails = [
    {
        icon: Phone,
        title: "اتصل بنا",
        details: ["+966 59 881 7394"],
        color: "bg-blue-500/10 text-blue-500",
    },
    {
        icon: Mail,
        title: "البريد الإلكتروني",
        details: ["AlAARASHIDI1995@GMAIL.COM"],
        color: "bg-gold-500/10 text-brand-gold",
    },
    {
        icon: MapPin,
        title: "الموقع",
        details: ["جدة, الــمملكة الــعربية الــسعودية"],
        color: "bg-green-500/10 text-green-500",
    },
    {
        icon: Clock,
        title: "ساعات العمل",
        details: ["الأحد - الخميس", "09:00 ص - 05:00 م"],
        color: "bg-purple-500/10 text-purple-500",
    },
];

export default function ContactInfo() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <section className="py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {contactDetails.map((item, index) => (
                    <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className={`p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${isDark
                            ? "bg-brand-blue/40 border-white/5 hover:border-brand-gold/30 hover:shadow-lg hover:shadow-brand-gold/5"
                            : "bg-white border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-gold/20"
                            }`}
                    >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${item.color.split(' ')[0]} ${item.color.split(' ')[1]}`}>
                            <item.icon className="w-6 h-6" />
                        </div>
                        <h3 className={`text-xl font-bold mb-4 ${isDark ? "text-white" : "text-brand-blue"}`}>
                            {item.title}
                        </h3>
                        <div className="space-y-1">
                            {item.details.map((detail, dIdx) => (
                                <p key={dIdx} className={`${isDark ? "text-white/60" : "text-gray-600"} font-medium`}>
                                    {detail}
                                </p>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
