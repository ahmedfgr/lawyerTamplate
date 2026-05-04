"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Facebook,
    Twitter,
    Linkedin,
    Link as LinkIcon,
    ChevronDown
} from "lucide-react";

interface BlogSidebarProps {
    author: {
        name: string;
        avatar: string;
        role: string;
        bio: string;
    };
    toc: { title: string; id: string }[];
    relatedPosts: { title: string; href: string }[];
}

export default function BlogSidebar({ author, toc, relatedPosts }: BlogSidebarProps) {
    return (
        <aside className="space-y-12 h-fit md:sticky md:top-32">

            {/* Table of Contents */}
            <div className="bg-gray-50 dark:bg-white/5 p-6 md:p-8 rounded-2xl border border-gray-100 dark:border-white/10">
                <details className="group [&_summary::-webkit-details-marker]:hidden" open>
                    <summary className="flex items-center justify-between cursor-pointer list-none py-2">
                        <h4 className="text-brand-blue dark:text-brand-gold font-bold text-lg flex items-center gap-2 select-none">
                            <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
                            جدول المحتويات
                        </h4>
                    </summary>
                    <ul className="space-y-4 text-sm mt-6 transition-all duration-300 ease-in-out">
                        {toc.map((item, index) => (
                            <li key={index}>
                                <a
                                    href={`#${item.id}`}
                                    className="text-gray-600 dark:text-white/60 hover:text-brand-gold transition-colors flex items-center gap-2"
                                >
                                    <span className="text-brand-gold opacity-30 min-w-[20px]">{index + 1}.</span>
                                    {item.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </details>
            </div>

            {/* Author Card */}
            <div className="bg-brand-blue text-white p-8 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-brand-gold/20 transition-all" />

                <h4 className="text-brand-gold font-bold text-lg mb-6 relative z-10">عن الكاتب</h4>
                <div className="flex items-center gap-4 mb-4 relative z-10">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-brand-gold/30">
                        <Image
                            src={author.avatar || "https://ui-avatars.com/api/?name=" + author.name}
                            alt={author.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <p className="font-bold text-lg">{author.name}</p>
                        <p className="text-brand-gold text-xs">{author.role}</p>
                    </div>
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-6 relative z-10">
                    {author.bio}
                </p>

                <button className="w-full py-2 bg-white/10 hover:bg-brand-gold hover:text-brand-blue rounded-lg text-sm font-bold transition-all border border-white/10">
                    عرض الملف الشخصي
                </button>
            </div>

            {/* Related Posts */}
            <div>
                <h4 className="text-brand-blue dark:text-brand-gold font-bold text-lg mb-6 border-r-4 border-brand-gold pr-3">مقالات ذات صلة</h4>
                <ul className="space-y-4">
                    {relatedPosts.map((post, index) => (
                        <li key={index} className="group">
                            <Link
                                href={post.href}
                                className="text-gray-700 dark:text-white/70 group-hover:text-brand-gold transition-colors text-sm leading-snug block"
                            >
                                • {post.title}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Social Share */}
            <div>
                <h4 className="text-brand-blue dark:text-brand-gold font-bold text-lg mb-6 border-r-4 border-brand-gold pr-3 text-sm uppercase tracking-wider">مشاركة المقال</h4>
                <div className="flex gap-3">
                    <button className="w-10 h-10 rounded-full border border-gray-100 dark:border-white/10 flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all">
                        <Facebook className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 rounded-full border border-gray-100 dark:border-white/10 flex items-center justify-center hover:bg-[#1DA1F2] hover:text-white transition-all">
                        <Twitter className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 rounded-full border border-gray-100 dark:border-white/10 flex items-center justify-center hover:bg-[#0077b5] hover:text-white transition-all">
                        <Linkedin className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 rounded-full border border-gray-100 dark:border-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-blue transition-all">
                        <LinkIcon className="w-5 h-5" />
                    </button>
                </div>
            </div>

        </aside>
    );
}
