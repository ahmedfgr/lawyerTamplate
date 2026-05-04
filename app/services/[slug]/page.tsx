"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceFeatures from "@/components/services/ServiceFeatures";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import CTASection from "@/components/home/CTASection";
import { getServiceBySlug } from "@/data/services-data";

export default function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const service = getServiceBySlug(slug);

    if (!service) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-[var(--background)] transition-colors duration-500">
            <ServiceHero
                title={service.title}
                description={service.description}
                icon={service.icon}
            />

            <ServiceFeatures features={service.features} />

            <ServiceProcess process={service.process} />

            <ServiceFAQ faqs={service.faqs} />

            <CTASection />
        </div>
    );
}
