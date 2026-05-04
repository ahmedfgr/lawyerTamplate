"use client";

import React from "react";

interface BlogContentProps {
    content: string;
}
import { useTheme } from "@/components/providers/ThemeProvider";

export default function BlogContent({ content }: BlogContentProps) {
    const { theme } = useTheme();
    // const isDark = theme === "dark"; // Kept for future styling logic if needed

    return (
        <div
            className="prose prose-lg dark:prose-invert max-w-none prose-brand dark:prose-gold prose-h2:text-3xl prose-h2:md:text-4xl prose-h2:font-bold prose-p:text-base prose-p:md:text-lg prose-p:leading-relaxed prose-li:text-base prose-li:md:text-lg dark:text-white"
            dangerouslySetInnerHTML={{ __html: content }}
        />
    );
}
