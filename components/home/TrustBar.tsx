"use client";

import { Scale, Clock, Users, Star } from "lucide-react";

const stats = [
    {
        id: 1,
        label: "قضية رابحة",
        value: "+500",
        icon: Scale,
    },
    {
        id: 2,
        label: "سناوت خبرة",
        value: "+15",
        icon: Clock,
    },
    {
        id: 3,
        label: "عميل راضٍ",
        value: "+300",
        icon: Users,
    },
    {
        id: 4,
        label: "تقييم العملاء",
        value: "4.9/5",
        icon: Star,
    },
];

export default function TrustBar() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-white/10 mt-8">
            {stats.map((stat) => (
                <div key={stat.id} className="flex flex-col items-center md:items-start text-center md:text-right">
                    <div className="flex items-center gap-2 mb-2">
                        <stat.icon className="w-5 h-5 text-brand-gold" />
                        <span className="text-2xl font-bold text-white">{stat.value}</span>
                    </div>
                    <span className="text-sm text-gray-300">{stat.label}</span>
                </div>
            ))}
        </div>
    );
}
