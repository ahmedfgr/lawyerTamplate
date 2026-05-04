"use client";

import Link from "next/link";
import Image from "next/image";
import logo from "../../public/Logo.png";
import { useTheme } from "../providers/ThemeProvider";

export default function Logo() {
    const { theme } = useTheme();
    return (
        <Link href="/" className="flex items-center gap-2 md:gap-3 group">
            <div className="relative w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl flex items-center justify-center transition-soft group-hover:scale-105">
                {/* Simple stylized SVG for Scale of Justice since image generation failed */}
                <Image
                    src={logo}
                    alt="Logo"
                    className="w-full h-full object-contain p-1"
                />
            </div>
            <div className="flex flex-col">
                <span className={`text-lg md:text-2xl font-bold leading-tight tracking-tight transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-brand-blue'
                    }`}>
                    مكتب الاء
                </span>
                <span className="text-[10px] md:text-sm font-medium text-brand-gold tracking-widest uppercase transition-colors duration-300">
                    للمحاماة والإستشارات القانونية
                </span>
            </div>
        </Link>
    );
}
