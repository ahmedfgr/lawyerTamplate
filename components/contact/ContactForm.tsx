"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, ChevronDown, Check } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

import { supabase } from "@/lib/supabase";

const serviceOptions = [
    "القضايا التجارية والشركات",
    "القضايا العقارية",
    "قضايا الأحوال الشخصية",
    "القضايا الجنائية",
    "القضايا العمالية",
    "القضايا الإدارية",
    "أخرى"
];

export default function ContactForm() {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const [isOpen, setIsOpen] = useState(false);
    const [selectedService, setSelectedService] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        const { error } = await supabase
            .from("contact_messages")
            .insert([
                {
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    service_type: selectedService,
                    message: formData.message,
                }
            ]);

        if (error) {
            console.error("Error submitting form:", error);
            setStatus("error");
        } else {
            setStatus("success");
            setFormData({ name: "", email: "", phone: "", message: "" });
            setSelectedService("");
        }
    };

    return (
        <section className="py-12">
            <div className={`rounded-3xl overflow-hidden border ${isDark ? "bg-brand-blue/50 border-white/5 shadow-2xl" : "bg-white border-gray-100 shadow-2xl shadow-gray-200/50"
                }`}>
                <div className="grid grid-cols-1 lg:grid-cols-5">
                    {/* Form Content */}
                    <div className="lg:col-span-3 p-8 md:p-12">
                        <h2 className={`text-3xl font-bold mb-8 ${isDark ? "text-white" : "text-brand-blue"}`}>
                            أرسل لنا <span className="text-brand-gold">رسالة</span>
                        </h2>

                        {status === "success" ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="p-8 bg-green-500/10 border border-green-500/20 rounded-2xl text-center"
                            >
                                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Check className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-green-500 mb-2">تم الإرسال بنجاح!</h3>
                                <p className={isDark ? "text-white/70" : "text-gray-600"}>سنتواصل معك في أقرب وقت ممكن.</p>
                                <button
                                    onClick={() => setStatus("idle")}
                                    className="mt-6 text-brand-gold font-bold hover:underline"
                                >
                                    إرسال رسالة أخرى
                                </button>
                            </motion.div>
                        ) : (
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className={`text-sm font-bold ${isDark ? "text-white/80" : "text-brand-blue/80"}`}>الاسم الكامل</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="أحمد علي"
                                            className={`w-full px-6 py-4 rounded-xl border outline-none transition-all ${isDark
                                                ? "bg-white/5 border-white/10 focus:border-brand-gold text-white"
                                                : "bg-gray-50 border-gray-200 focus:border-brand-blue text-brand-blue"
                                                }`}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className={`text-sm font-bold ${isDark ? "text-white/80" : "text-brand-blue/80"}`}>البريد الإلكتروني</label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            placeholder="example@mail.com"
                                            className={`w-full px-6 py-4 rounded-xl border outline-none transition-all ${isDark
                                                ? "bg-white/5 border-white/10 focus:border-brand-gold text-white"
                                                : "bg-gray-50 border-gray-200 focus:border-brand-blue text-brand-blue"
                                                }`}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className={`text-sm font-bold ${isDark ? "text-white/80" : "text-brand-blue/80"}`}>رقم الجوال</label>
                                        <input
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            placeholder="+966 5x xxx xxxx"
                                            className={`w-full px-6 py-4 rounded-xl border outline-none transition-all ${isDark
                                                ? "bg-white/5 border-white/10 focus:border-brand-gold text-white"
                                                : "bg-gray-50 border-gray-200 focus:border-brand-blue text-brand-blue"
                                                }`}
                                        />
                                    </div>
                                    <div className="space-y-2 relative" ref={dropdownRef}>
                                        <label className={`text-sm font-bold ${isDark ? "text-white/80" : "text-brand-blue/80"}`}>نوع الخدمة</label>

                                        {/* Custom Dropdown Trigger */}
                                        <div
                                            onClick={() => setIsOpen(!isOpen)}
                                            className={`w-full px-6 py-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all duration-300 ${isDark
                                                ? "bg-white/5 border-white/10 hover:border-brand-gold/50 text-white"
                                                : "bg-gray-50 border-gray-200 hover:border-brand-blue/30 text-brand-blue"
                                                } ${isOpen ? (isDark ? 'border-brand-gold ring-1 ring-brand-gold/50' : 'border-brand-blue ring-1 ring-brand-blue/10') : ''}`}
                                        >
                                            <span className={!selectedService ? (isDark ? 'text-white/40' : 'text-gray-400') : ''}>
                                                {selectedService || "اختر نوع الخدمة"}
                                            </span>
                                            <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-gold' : (isDark ? 'text-white/40' : 'text-gray-400')}`} />
                                        </div>

                                        {/* Dropdown Options List */}
                                        <AnimatePresence>
                                            {isOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    animate={{ opacity: 1, y: 5, scale: 1 }}
                                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    transition={{ duration: 0.2 }}
                                                    className={`absolute z-50 left-0 right-0 top-full mt-1 p-2 rounded-2xl border shadow-2xl backdrop-blur-xl ${isDark
                                                        ? "bg-[#1a2f5f]/95 border-white/10"
                                                        : "bg-white/95 border-gray-100"
                                                        }`}
                                                >
                                                    <div className="max-h-64 overflow-y-auto no-scrollbar py-1">
                                                        {serviceOptions.map((option) => (
                                                            <div
                                                                key={option}
                                                                onClick={() => {
                                                                    setSelectedService(option);
                                                                    setIsOpen(false);
                                                                }}
                                                                className={`px-4 py-3 rounded-xl flex items-center justify-between transition-colors cursor-pointer mb-1 last:mb-0 ${selectedService === option
                                                                    ? (isDark ? "bg-brand-gold/20 text-brand-gold" : "bg-brand-blue/5 text-brand-blue")
                                                                    : (isDark ? "text-white/80 hover:bg-white/5 hover:text-white" : "text-gray-700 hover:bg-gray-50 hover:text-brand-blue")
                                                                    }`}
                                                            >
                                                                <span className="font-medium">{option}</span>
                                                                {selectedService === option && <Check className="w-4 h-4" />}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className={`text-sm font-bold ${isDark ? "text-white/80" : "text-brand-blue/80"}`}>رسالتك</label>
                                    <textarea
                                        rows={5}
                                        required
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        placeholder="كيف يمكننا مساعدتك؟"
                                        className={`w-full px-6 py-4 rounded-xl border outline-none transition-all resize-none ${isDark
                                            ? "bg-white/5 border-white/10 focus:border-brand-gold text-white"
                                            : "bg-gray-50 border-gray-200 focus:border-brand-blue text-brand-blue"
                                            }`}
                                    ></textarea>
                                </div>

                                {status === "error" && (
                                    <p className="text-red-500 font-bold text-sm">عذراً، حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى.</p>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === "loading"}
                                    className={`w-full md:w-auto bg-brand-gold text-brand-blue px-10 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all hover:bg-white hover:text-brand-blue shadow-lg shadow-brand-gold/20 ${status === "loading" ? "opacity-50 cursor-not-allowed" : ""}`}
                                >
                                    {status === "loading" ? "جاري الإرسال..." : "إرسال الطلب"}
                                    <Send className="w-5 h-5" />
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Side Info / Map Placeholder */}
                    <div className="lg:col-span-2 bg-brand-blue p-8 md:p-12 text-white flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-full h-full bg-brand-gold/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />

                        <h3 className="text-3xl font-bold mb-6 relative z-10">لماذا تختارنا؟</h3>
                        <ul className="space-y-6 relative z-10">
                            {[
                                "فريق قانوني متخصص بخبرة طويلة",
                                "تعامل بشفافية ووضوح تام",
                                "سرية تامة لجميع المعلومات والبيانات",
                                "تقارير دورية عن سير القضايا"
                            ].map((text, i) => (
                                <li key={i} className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded-full bg-brand-gold/20 border border-brand-gold flex items-center justify-center shrink-0 mt-1">
                                        <div className="w-2 h-2 rounded-full bg-brand-gold" />
                                    </div>
                                    <p className="text-white/90 font-medium">{text}</p>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10 relative z-10">
                            <p className="text-brand-gold text-sm font-bold mb-2 uppercase tracking-wider">نحن متاحون</p>
                            <h4 className="text-xl font-bold">للاجتماعات الشخصية والافتراضية</h4>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
