"use client";

import React from "react";
import Link from "next/link";
import { ChevronLeft, Home } from "lucide-react";

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbProps {
    items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
    return (
        <nav className="flex mb-8 text-sm" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-rtl space-x-reverse">
                <li className="flex items-center">
                    <Link href="/" className="text-gray-500 hover:text-brand-gold flex items-center gap-1 transition-colors">
                        <Home className="w-4 h-4" />
                        الرئيسية
                    </Link>
                </li>
                {items.map((item, index) => (
                    <li key={index} className="flex items-center group">
                        <ChevronLeft className="w-4 h-4 mx-2 text-gray-400" />
                        {item.href ? (
                            <Link
                                href={item.href}
                                className="text-gray-500 hover:text-brand-gold transition-colors"
                            >
                                {item.label}
                            </Link>
                        ) : (
                            <span className="text-brand-gold font-medium truncate max-w-[200px] md:max-w-none" aria-current="page">
                                {item.label}
                            </span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
