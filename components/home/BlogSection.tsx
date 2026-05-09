"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useTheme } from "@/components/providers/ThemeProvider";

export default function BlogSection() {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const [posts, setPosts] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        async function fetchPosts() {
            try {
                const { data, error } = await supabase
                    .from('posts')
                    .select(`
                        *,
                        author:authors(*),
                        category:categories(*)
                    `)
                    .order('date', { ascending: false })
                    .limit(3);

                if (error) {
                    console.error('Error fetching posts:', error);
                } else {
                    setPosts(data || []);
                }
            } catch (err) {
                console.error('Unexpected error:', err);
            } finally {
                setLoading(false);
            }
        }

        fetchPosts();
    }, []);

    if (loading) {
        return (
            <section id="blog" className="py-20 bg-[var(--background)] transition-colors duration-500 overflow-hidden">
                <div className="container mx-auto px-6 md:px-12 lg:px-24">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div>
                            <div className="h-10 w-64 bg-gray-200 dark:bg-white/10 rounded animate-pulse mb-4" />
                            <div className="h-1.5 w-24 bg-gray-200 dark:bg-white/10 rounded-full animate-pulse" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-96 bg-gray-200 dark:bg-white/5 rounded-2xl animate-pulse" />
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="blog" className="py-20 bg-[var(--background)] transition-colors duration-500 overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">

                {/* Section Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4"
                        >
                            المدونة القانونية - آخر المقالات والاستشارات
                        </motion.h2>
                        <motion.div
                            initial={{ opacity: 0, width: 0 }}
                            whileInView={{ opacity: 1, width: "100px" }}
                            viewport={{ once: true }}
                            className="h-1.5 bg-brand-gold rounded-full"
                        />
                    </div>
                    <Link
                        href="/blog"
                        className="text-brand-gold font-bold hover:underline flex items-center gap-2 transition-all"
                    >
                        عرض جميع المقالات
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {posts.map((post, index) => (
                        <motion.article
                            key={post.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className={`group rounded-2xl overflow-hidden border transition-all duration-500 flex flex-col h-full hover:-translate-y-2 ${isDark
                                ? "bg-gradient-to-br from-[#1a2f5f]/90 to-[#15244d]/80 border-white/10 hover:border-brand-gold/50 shadow-2xl shadow-black/40 hover:shadow-brand-gold/20"
                                : "bg-gradient-to-br from-white to-gray-50/50 border-gray-200/60 shadow-lg hover:shadow-2xl backdrop-blur-sm"
                                }`}
                        >
                            {/* Image Container with Enhanced Overlay */}
                            <div className="relative h-52 overflow-hidden">
                                <Image
                                    src={post.image || '/placeholder.jpg'}
                                    alt={post.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

                                {/* Premium Category Badge */}
                                <div className="absolute top-4 left-4 z-10">
                                    <span className="bg-gradient-to-r from-brand-gold to-brand-gold/80 text-brand-blue text-xs font-bold px-4 py-2 rounded-full shadow-lg backdrop-blur-md border border-brand-gold/20">
                                        {post.category?.name}
                                    </span>
                                </div>

                                {/* Decorative Corner Accent */}
                                <div className="absolute bottom-0 right-0 w-20 h-20 bg-brand-gold/10 blur-2xl group-hover:bg-brand-gold/20 transition-all duration-500" />
                            </div>

                            {/* Content with Enhanced Spacing */}
                            <div className="p-6 flex flex-col flex-grow relative">
                                {/* Subtle Background Pattern */}
                                <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.02] dark:opacity-[0.03]">
                                    <Calendar className="w-full h-full text-brand-gold" />
                                </div>

                                {/* Meta Information with Icons */}
                                <div className="flex items-center gap-4 text-xs mb-4 relative z-10">
                                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors ${isDark ? "text-white/70 bg-white/5" : "text-gray-600 bg-gray-100/80"}`}>
                                        <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                                        {post.date}
                                    </div>
                                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors ${isDark ? "text-white/70 bg-white/5" : "text-gray-600 bg-gray-100/80"}`}>
                                        <User className="w-3.5 h-3.5 text-brand-gold" />
                                        {post.author?.name}
                                    </div>
                                </div>

                                {/* Title with Enhanced Typography */}
                                <h3 className={`relative text-xl font-bold mb-3 leading-tight transition-colors duration-300 line-clamp-2 ${isDark ? "text-white group-hover:text-brand-gold" : "text-brand-blue group-hover:text-brand-blue/90"
                                    }`}>
                                    <Link href={`/blog/${post.slug}`} className="hover:underline decoration-brand-gold decoration-2 underline-offset-4">
                                        {post.title}
                                    </Link>
                                </h3>

                                {/* Description with Better Readability */}
                                <p className={`relative text-sm mb-6 line-clamp-3 leading-relaxed transition-colors duration-300 ${isDark ? "text-white/75 group-hover:text-white/85" : "text-gray-600 group-hover:text-gray-700"}`}>
                                    {post.description}
                                </p>

                                {/* Call to Action with Premium Styling */}
                                <div className="mt-auto relative">
                                    <Link
                                        href={`/blog/${post.slug}`}
                                        className="inline-flex items-center gap-2 text-brand-gold text-sm font-bold group/link transition-all duration-300"
                                    >
                                        <span className="border-b-2 border-transparent group-hover/link:border-brand-gold transition-all duration-300">اقرأ المزيد</span>
                                        <ArrowLeft className="w-4 h-4 group-hover/link:-translate-x-2 transition-transform duration-300" />
                                    </Link>
                                </div>

                                {/* Premium Border Accent */}
                                <div className="absolute bottom-0 right-0 w-0 h-1 bg-gradient-to-l from-brand-gold to-transparent group-hover:w-full transition-all duration-500 rounded-br-2xl" />
                            </div>
                        </motion.article>
                    ))}
                </div>

            </div>
        </section>
    );
}
