"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Target, Scale } from "lucide-react";
import { useTheme } from "../providers/ThemeProvider";

interface TabContent {
    id: string;
    title: string;
    icon: React.ReactNode;
    content: React.ReactNode;
}

export default function AboutSection() {
    const [activeTab, setActiveTab] = useState("about");
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const getHeadingClass = () => `text-2xl font-bold mb-4 ${isDark ? 'text-brand-gold' : 'text-brand-blue'}`;

    const tabs: TabContent[] = [
        {
            id: "about",
            title: "عنّا",
            icon: <Building2 className="w-5 h-5" />,
            content: (
                <div>
                    <h3 className={getHeadingClass()}>مكتب المحامية آلاء الرشيدي</h3>
                    <p className="text-lg leading-relaxed opacity-90">
                        مكتب المحامية آلاء ماهر عبدالله الرشيدي هو مكتب قانوني متخصص في تقديم الدعم والاستشارات القانونية للشركات والمنشآت التجارية، مع التركيز على الحلول الوقائية التي تحمي الأعمال وتدعم نموها النظامي بثقة واستقرار.
                        <br /><br />
                        نؤمن أن العمل القانوني ليس مجرد معالجة نزاعات، بل هو شراكة استراتيجية تهدف إلى بناء بيئة تشغيلية آمنة ومتوافقة مع الأنظمة، تساعد العملاء على اتخاذ قرارات مدروسة وتحقيق أهدافهم بكفاءة.
                    </p>
                </div>
            )
        },
        {
            id: "vision",
            title: "الرؤية",
            icon: <Target className="w-5 h-5" />,
            content: (
                <div>
                    <h3 className={getHeadingClass()}>رؤيتنا المستقبيلة</h3>
                    <p className="text-lg leading-relaxed opacity-90">
                        أن نكون شريكًا قانونيًا موثوقًا ورائدًا في تقديم الخدمات القانونية للشركات، وأن نُعرف بالاحترافية والتميز في بناء بيئة أعمال مستقرة ومتوافقة مع الأنظمة، تسهم في دعم نمو عملائنا واستدامة نجاحهم.
                    </p>
                </div>
            )
        },
        {
            id: "mission",
            title: "الرسالة",
            icon: <Scale className="w-5 h-5" />,
            content: (
                <div>
                    <h3 className={getHeadingClass()}>رسالتنا المهنية</h3>
                    <p className="text-lg leading-relaxed opacity-90">
                        تقديم خدمات قانونية دقيقة وفعالة تقوم على الوقاية قبل النزاع، من خلال استشارات متخصصة ودعم مستمر في العقود والامتثال والحوكمة، مع الالتزام بأعلى معايير المهنية والسرية، وبناء علاقة شراكة طويلة الأمد قائمة على الثقة والقيمة الحقيقية للعميل.
                    </p>
                </div>
            )
        }
    ];

    return (
        <section id="about" className="py-20 bg-[var(--background)] transition-colors duration-500 overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Left: Image (40% width on desktop) */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-[40%] relative"
                    >
                        <div className="relative w-full h-[250px] md:h-[400px] lg:h-[500px] rounded-xl overflow-hidden shadow-xl border-4 border-brand-gold/10">
                            <Image
                                src="/aboutUs.png"
                                alt="فريق مكتب المحاماة"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                        {/* Decorative background element */}
                        <div className="absolute -z-10 -bottom-6 -left-6 w-32 h-32 bg-brand-gold/10 rounded-full blur-3xl"></div>
                    </motion.div>

                    {/* Right: Tabs and Content (60% width on desktop) */}
                    <div className="w-full lg:w-[60%] flex flex-col gap-8">
                        {/* Tabs Bar */}
                        <div className="flex border-b border-gray-200 dark:border-white/10 w-full overflow-x-auto no-scrollbar">
                            {tabs.map((tab) => {
                                const isActive = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-3 px-6 py-4 text-lg font-bold transition-all duration-300 relative whitespace-nowrap min-w-[120px] justify-center ${isActive
                                            ? "text-[var(--foreground)]"
                                            : "text-gray-500 dark:text-gray-400 hover:text-brand-gold"
                                            }`}
                                    >
                                        <span className={`${isActive ? "text-brand-gold" : ""}`}>{tab.icon}</span>
                                        {tab.title}
                                        {isActive && (
                                            <motion.div
                                                layoutId="activeTabUnderline"
                                                className="absolute bottom-0 left-0 right-0 h-1 bg-brand-gold rounded-full"
                                                initial={false}
                                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                            />
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Content Area */}
                        <div className={`min-h-[300px] p-6 lg:p-8 rounded-3xl transition-all duration-500 border ${isDark
                            ? "bg-[#15244d] border-white/5 shadow-2xl"
                            : "bg-white border-gray-100 shadow-xl"
                            }`}>
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                    className={isDark ? "text-white" : "text-brand-blue"}
                                >
                                    {tabs.find(t => t.id === activeTab)?.content}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
