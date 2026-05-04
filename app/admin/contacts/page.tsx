"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
    Mail,
    Phone,
    Calendar,
    Trash2,
    CheckCircle,
    Clock,
    Filter,
    ChevronRight,
    Search
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ContactMessage {
    id: string;
    name: string;
    email: string;
    phone: string;
    message: string;
    status: string;
    service_type: string;
    created_at: string;
}

export default function ContactsAdminPage() {
    const [messages, setMessages] = useState<ContactMessage[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<"all" | "new" | "read">("all");
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchMessages = async () => {
            setLoading(true);
            const query = supabase.from("contact_messages").select("*").order("created_at", { ascending: false });

            const { data, error } = await query;
            if (error) console.error("Error fetching messages:", error);
            else setMessages(data || []);
            setLoading(false);
        };
        fetchMessages();
    }, []);

    const toggleStatus = async (id: string, currentStatus: string) => {
        const newStatus = currentStatus === "new" ? "read" : "new";
        const { error } = await supabase
            .from("contact_messages")
            .update({ status: newStatus })
            .eq("id", id);

        if (!error) {
            setMessages(messages.map(m => m.id === id ? { ...m, status: newStatus } : m));
        }
    };

    const deleteMessage = async (id: string) => {
        if (!confirm("هل أنت متأكد من حذف هذه الرسالة؟")) return;

        const { error } = await supabase
            .from("contact_messages")
            .delete()
            .eq("id", id);

        if (!error) {
            setMessages(messages.filter(m => m.id !== id));
        }
    };

    const filteredMessages = messages.filter(m => {
        const matchesFilter = filter === "all" || m.status === filter;
        const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            m.message.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#0a192f] p-4 md:p-8 font-sans" dir="rtl">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-brand-blue dark:text-brand-gold mb-2">إدارة الرسائل</h1>
                        <p className="text-gray-500 dark:text-gray-400">تابع استفسارات وطلبات العملاء من الموقع</p>
                    </div>

                    <div className="flex bg-white dark:bg-white/5 p-1 rounded-xl border border-gray-200 dark:border-white/10">
                        <button
                            onClick={() => setFilter("all")}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === "all" ? "bg-brand-gold text-brand-blue shadow-lg" : "text-gray-500 hover:text-brand-gold"}`}
                        >
                            الكل
                        </button>
                        <button
                            onClick={() => setFilter("new")}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === "new" ? "bg-brand-gold text-brand-blue shadow-lg" : "text-gray-500 hover:text-brand-gold"}`}
                        >
                            جديد
                        </button>
                        <button
                            onClick={() => setFilter("read")}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === "read" ? "bg-brand-gold text-brand-blue shadow-lg" : "text-gray-500 hover:text-brand-gold"}`}
                        >
                            مقروء
                        </button>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="relative mb-6">
                    <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="بحث بالاسم، الإيميل أو محتوى الرسالة..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pr-12 pl-4 py-4 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 outline-none focus:border-brand-gold transition-all"
                    />
                </div>

                {/* Loading State */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-gold mb-4"></div>
                        <p className="text-gray-500">جاري تحميل الرسائل...</p>
                    </div>
                ) : filteredMessages.length === 0 ? (
                    <div className="text-center py-20 bg-white dark:bg-white/5 rounded-3xl border border-dashed border-gray-200 dark:border-white/10">
                        <Mail className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-gray-400">لا توجد رسائل حالياً</h3>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        <AnimatePresence>
                            {filteredMessages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className={`group bg-white dark:bg-white/5 border rounded-3xl p-6 transition-all hover:shadow-xl ${msg.status === 'new' ? 'border-brand-gold/30 ring-1 ring-brand-gold/10' : 'border-gray-100 dark:border-white/5 opacity-80'}`}
                                >
                                    <div className="flex flex-col md:flex-row justify-between gap-6">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="text-xl font-bold text-brand-blue dark:text-white">{msg.name}</h3>
                                                {msg.status === 'new' && (
                                                    <span className="bg-brand-gold text-brand-blue text-[10px] font-black px-2 py-0.5 rounded-full uppercase">جديد</span>
                                                )}
                                                <span className="text-xs text-brand-gold font-bold bg-brand-gold/10 px-3 py-1 rounded-full">{msg.service_type || "استفسار عام"}</span>
                                            </div>

                                            <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                                                <div className="flex items-center gap-1.5 hover:text-brand-gold transition-colors">
                                                    <Mail className="w-4 h-4" />
                                                    <a href={`mailto:${msg.email}`}>{msg.email}</a>
                                                </div>
                                                <div className="flex items-center gap-1.5 hover:text-brand-gold transition-colors">
                                                    <Phone className="w-4 h-4" />
                                                    <a href={`tel:${msg.phone}`}>{msg.phone}</a>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Calendar className="w-4 h-4" />
                                                    <span>{new Date(msg.created_at).toLocaleDateString('ar-SA')}</span>
                                                </div>
                                            </div>

                                            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-black/20 text-gray-700 dark:text-gray-300 leading-relaxed">
                                                {msg.message}
                                            </div>
                                        </div>

                                        <div className="flex md:flex-col justify-end items-center gap-2">
                                            <button
                                                onClick={() => toggleStatus(msg.id, msg.status)}
                                                className={`p-3 rounded-xl transition-all ${msg.status === 'new' ? 'bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white' : 'bg-gray-100 dark:bg-white/10 text-gray-400 hover:bg-brand-gold hover:text-brand-blue'}`}
                                                title={msg.status === 'new' ? "تحديد كمقروء" : "تحديد كجديد"}
                                            >
                                                {msg.status === 'new' ? <CheckCircle className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                                            </button>
                                            <button
                                                onClick={() => deleteMessage(msg.id)}
                                                className="p-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                                                title="حذف الرسالة"
                                            >
                                                <Trash2 className="w-6 h-6" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </div>
    );
}
