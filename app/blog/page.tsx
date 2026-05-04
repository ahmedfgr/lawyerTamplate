
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, User, ArrowLeft, Search } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useState, useMemo } from "react";

export default function BlogPage() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    // Filtering State
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("all");

    // Extract unique categories
    const categories = useMemo(() => {
        const uniqueCategories = Array.from(new Set(blogPosts.map(post => post.category.name)));
        return ["الكل", ...uniqueCategories];
    }, []);

    // Filter posts
    const filteredPosts = useMemo(() => {
        return blogPosts.filter(post => {
            const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                post.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = activeCategory === "الكل" || post.category.name === activeCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, activeCategory]);

    return (
        <div className="min-h-screen bg-[var(--background)] pt-24 pb-12 transition-colors duration-500">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">

                {/* Page Header */}
                <div className="text-center mb-16 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -z-10" />
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? "text-white" : "text-brand-blue"}`}
                    >
                        المدونة القانونية
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className={`text-lg max-w-2xl mx-auto leading-relaxed ${isDark ? "text-white" : "text-gray-600"}`}
                    >
                        اكتشف أحدث المقالات والتحليلات القانونية في نظام الشركات، العقارات، والأعمال في المملكة العربية السعودية.
                    </motion.p>

                    {/* Search Bar */}
                    <div className="flex flex-col items-center gap-6 mt-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="w-full max-w-md relative group"
                        >
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="ابحث عن مقال..."
                                className={`w-full h-12 pr-12 pl-4 rounded-full border backdrop-blur-sm focus:outline-none focus:ring-1 transition-all ${isDark
                                    ? "bg-white border-brand-gold focus:ring-brand-gold text-brand-blue"
                                    : "bg-white/50 border-gray-200 focus:border-brand-gold focus:ring-brand-gold dark:border-white/10 dark:bg-white/5"
                                    }`}
                            />
                            <Search className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${isDark ? "text-brand-gold" : "text-gray-400 group-focus-within:text-brand-gold"
                                }`} />
                        </motion.div>

                        {/* Category Filters */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="flex flex-wrap justify-center gap-2"
                        >
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === category
                                        ? "bg-brand-gold text-white shadow-lg shadow-brand-gold/20"
                                        : isDark
                                            ? "bg-white/5 border border-white/10 text-white hover:bg-white/10"
                                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </motion.div>
                    </div>
                </div>

                {/* Blog Grid */}
                {filteredPosts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPosts.map((post, index) => (
                            <motion.article
                                key={post.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`group rounded-2xl overflow-hidden border transition-all duration-500 flex flex-col h-full ${isDark
                                    ? "bg-[var(--background)] border-white/10 shadow-none hover:shadow-brand-gold/5"
                                    : "bg-white border-gray-100 shadow-sm hover:shadow-xl"
                                    }`}
                            >
                                {/* Image Container */}
                                <div className="relative h-56 overflow-hidden">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span
                                            className="text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md shadow-lg"
                                            style={{ backgroundColor: post.category.color }}
                                        >
                                            {post.category.name}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex items-center gap-4 text-xs mb-4">
                                        <div className={`flex items-center gap-1 ${isDark ? "text-white/60" : "text-gray-500"}`}>
                                            <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                                            {post.date}
                                        </div>
                                        <div className={`flex items-center gap-1 ${isDark ? "text-white/60" : "text-gray-500"}`}>
                                            <User className="w-3.5 h-3.5 text-brand-gold" />
                                            {post.author.name}
                                        </div>
                                    </div>

                                    <h2 className={`text-xl font-bold mb-3 leading-tight transition-colors line-clamp-2 ${isDark ? "text-white group-hover:text-brand-gold" : "text-brand-blue group-hover:text-brand-gold"
                                        }`}>
                                        <Link href={`/blog/${post.slug}`}>
                                            {post.title}
                                        </Link>
                                    </h2>

                                    <p className={`text-sm mb-6 line-clamp-3 leading-relaxed ${isDark ? "text-white/70" : "text-gray-600"}`}>
                                        {post.description}
                                    </p>

                                    <div className="mt-auto pt-6 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                                        <Link
                                            href={`/blog/${post.slug}`}
                                            className="inline-flex items-center gap-2 text-brand-blue dark:text-brand-gold text-sm font-bold group/link"
                                        >
                                            اقرأ المقال كاملاً
                                            <ArrowLeft className="w-4 h-4 group-hover/link:-translate-x-1 transition-transform" />
                                        </Link>
                                        <span className="text-xs text-gray-400 font-medium">
                                            {post.readTime}
                                        </span>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <div className="text-6xl mb-6">🔍</div>
                        <h3 className={`text-2xl font-bold mb-2 ${isDark ? "text-white" : "text-brand-blue"}`}>لم يتم العثور على مقالات</h3>
                        <p className={isDark ? "text-white/60" : "text-gray-500"}>حاول البحث باستخدام كلمات أخرى أو تغيير التصنيف.</p>
                        <button
                            onClick={() => { setSearchQuery(""); setActiveCategory("الكل"); }}
                            className="mt-8 px-6 py-2 bg-brand-gold text-white rounded-full font-bold hover:shadow-lg transition-all"
                        >
                            إعادة الضبط
                        </button>
                    </motion.div>
                )}

            </div>
        </div>
    );
}

