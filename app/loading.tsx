import React from "react";

export default function Loading() {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--background)]">
            <div className="relative flex flex-col items-center">
                {/* Outer Ring */}
                <div className="w-20 h-20 border-4 border-brand-gold/20 border-t-brand-gold rounded-full animate-spin" />
                
                {/* Inner Logo or Icon Placeholder */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-10 h-10 bg-brand-gold/10 rounded-lg flex items-center justify-center animate-pulse">
                        <div className="w-5 h-0.5 bg-brand-gold rounded-full rotate-45 absolute" />
                        <div className="w-5 h-0.5 bg-brand-gold rounded-full -rotate-45 absolute" />
                    </div>
                </div>

                <p className="mt-6 text-brand-gold font-bold text-lg tracking-widest animate-pulse">
                    جاري التحميل...
                </p>
                
                {/* Decorative background glow */}
                <div className="absolute -z-10 w-40 h-40 bg-brand-gold/5 blur-3xl rounded-full" />
            </div>
        </div>
    );
}
