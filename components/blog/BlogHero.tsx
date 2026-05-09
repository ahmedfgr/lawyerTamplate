"use client";

import React from "react";
import Image from "next/image";
import { Calendar, Clock, User, Share2 } from "lucide-react";
import { motion } from "framer-motion";

interface BlogHeroProps {
    post: {
        category: {
            name: string;
            color: string;
        };
        title: string;
        subtitle: string;
        featuredImage: {
            src: string;
            alt: string;
        };
        meta: {
            publishDate: string;
            readTime: string;
            author: {
                name: string;
            };
        };
    };
}

export default function BlogHero({ post }: BlogHeroProps) {
    return (
        <section className="relative mb-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl md:rounded-3xl overflow-hidden relative h-[300px] md:h-[500px] lg:h-[600px] shadow-2xl"
            >
                {/* Hero Image */}
                <Image
                    src={post.featuredImage.src || "/artifacts/llc_formation_guide.png"}
                    alt={post.featuredImage.alt}
                    fill
                    priority
                    className="object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-brand-blue/60 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16">
                    <div className="container mx-auto max-w-5xl">
                        {/* Category Tag */}
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="inline-block px-3 py-1 md:px-4 md:py-1.5 rounded-full text-white text-xs md:text-sm font-bold mb-4 md:mb-6 backdrop-blur-md border border-white/20"
                            style={{ backgroundColor: post.category.color } as React.CSSProperties}
                        >
                            🏷️ {post.category.name}
                        </motion.span>

                        {/* Title */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-2xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tigher md:leading-tight max-w-4xl"
                        >
                            {post.title}
                        </motion.h1>

                        {/* Meta Info */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="flex flex-wrap items-center gap-4 md:gap-6 text-white/90 text-xs md:text-base border-t border-white/10 pt-4 md:pt-6"
                        >
                            <div className="flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-brand-gold" />
                                <span>{post.meta.publishDate}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-5 h-5 text-brand-gold" />
                                <span>{post.meta.readTime}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <User className="w-5 h-5 text-brand-gold" />
                                <span>{post.meta.author.name}</span>
                            </div>
                            <button className="mr-auto p-2 bg-white/10 hover:bg-brand-gold hover:text-brand-blue rounded-full transition-all group" aria-label="Share">
                                <Share2 className="w-5 h-5" />
                            </button>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
