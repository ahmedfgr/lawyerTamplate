"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface Post {
    title: string;
    image: string;
    date: string;
    href: string;
    category: string;
}

interface RelatedPostsProps {
    posts: Post[];
}

export default function RelatedPosts({ posts }: RelatedPostsProps) {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <section className="py-20 border-t border-gray-100 dark:border-white/10 mt-12">
            <div className="container mx-auto">
                <h2 className="text-3xl font-bold text-brand-blue dark:text-brand-gold mb-12">مقالات قد تهمك</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {posts.map((post, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -10 }}
                            className={`rounded-2xl overflow-hidden transition-all duration-500 border flex flex-col h-full ${isDark
                                    ? "bg-[var(--background)] border-white/10 shadow-none hover:shadow-brand-gold/5"
                                    : "bg-white border-gray-100 shadow-sm hover:shadow-xl"
                                }`}
                        >
                            <div className="relative h-48">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="bg-brand-gold text-brand-blue text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">
                                        {post.category}
                                    </span>
                                </div>
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <span className={`text-xs mb-3 block ${isDark ? "text-white/60" : "text-gray-400"}`}>{post.date}</span>
                                <h3 className={`font-bold mb-4 leading-tight transition-colors line-clamp-2 ${isDark ? "text-white group-hover:text-brand-gold" : "text-brand-blue group-hover:text-brand-gold"
                                    }`}>
                                    {post.title}
                                </h3>
                                <div className="mt-auto">
                                    <Link
                                        href={post.href}
                                        className="text-brand-blue dark:text-brand-gold text-sm font-bold flex items-center gap-2 group"
                                    >
                                        اقرأ المقال
                                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
