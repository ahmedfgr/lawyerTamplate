import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import BlogSection from "@/components/home/BlogSection";
import CTASection from "@/components/home/CTASection";
import heroSchema from "@/data/hero-schema.json";

const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "خدمات مكتب المحاماة",
    "description": "نقدم خدمات قانونية متخصصة تشمل القضايا التجارية، العقارية، الأحوال الشخصية، الجنائية، العمالية، والإدارية.",
    "itemListElement": [
        {
            "@type": "Service",
            "name": "القضايا التجارية والشركات",
            "description": "استشارات قانونية للشركات وحل النزاعات التجارية",
            "provider": {
                "@type": "LegalService",
                "name": "مكتب المحامية آلاء الرشيدي"
            },
            "serviceType": "محاماة تجارية",
            "areaServed": "المملكة العربية السعودية"
        },
        {
            "@type": "Service",
            "name": "القضايا العقارية",
            "description": "محامي عقارات وتوثيق ونزاعات ملكية",
            "provider": {
                "@type": "LegalService",
                "name": "مكتب المحامية آلاء الرشيدي"
            },
            "serviceType": "قانون عقاري",
            "areaServed": "المملكة العربية السعودية"
        },
        {
            "@type": "Service",
            "name": "قضايا الأحوال الشخصية",
            "description": "محامي طلاق وحضانة وتوزيع تركات",
            "provider": {
                "@type": "LegalService",
                "name": "مكتب المحامية آلاء الرشيدي"
            },
            "serviceType": "قانون الأحوال الشخصية",
            "areaServed": "المملكة العربية السعودية"
        },
        {
            "@type": "Service",
            "name": "القضايا الجنائية",
            "description": "دفاع جنائي محترف وتمثيل قانوني",
            "provider": {
                "@type": "LegalService",
                "name": "مكتب المحامية آلاء الرشيدي"
            },
            "serviceType": "قانون جنائي",
            "areaServed": "المملكة العربية السعودية"
        },
        {
            "@type": "Service",
            "name": "القضايا العمالية",
            "description": "حماية حقوق العمال وحل النزاعات العمالية",
            "provider": {
                "@type": "LegalService",
                "name": "مكتب المحامية آلاء الرشيدي"
            },
            "serviceType": "قانون عمالي",
            "areaServed": "المملكة العربية السعودية"
        },
        {
            "@type": "Service",
            "name": "القضايا الإدارية",
            "description": "طعون إدارية وتمثيل أمام ديوان المظالم",
            "provider": {
                "@type": "LegalService",
                "name": "مكتب المحامية آلاء الرشيدي"
            },
            "serviceType": "قانون إداري",
            "areaServed": "المملكة العربية السعودية"
        }
    ]
};

const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "مدونة مكتب المحامية آلاء الرشيدي",
    "description": "مقالات قانونية متخصصة واستشارات في مختلف المجالات القانونية في السعودية",
    "url": "https://your-domain.com/blog",
    "publisher": {
        "@type": "LegalService",
        "name": "مكتب المحامية آلاء الرشيدي"
    },
    "blogPost": [
        {
            "@type": "BlogPosting",
            "@id": "https://your-domain.com/blog/guide-to-llc-formation",
            "headline": "دليلك الشامل لتأسيس شركة ذات مسؤولية محدودة في السعودية 2024",
            "description": "تعرف على الخطوات القانونية الكاملة لتأسيس شركة ذات مسؤولية محدودة، المستندات المطلوبة، والتكاليف وفقاً لأحدث التعديلات.",
            "datePublished": "2024-02-05T10:00:00+03:00",
            "author": {
                "@type": "Person",
                "name": "المحامي أحمد السعيد",
                "jobTitle": "محامي متخصص في القانون التجاري"
            },
            "articleSection": "القانون التجاري",
            "inLanguage": "ar-SA"
        }
    ]
};

export const metadata: Metadata = {
    title: "مكتب المحاماة | مدونة قانونية | استشارات قانونية احترافية",
    description: "اكتشف مدونتنا القانونية: مقالات متخصصة في تأسيس الشركات، القانون التجاري، العقاري، والأحوال الشخصية في السعودية. استشارات قانونية مهنية وحلول وقائية.",
    keywords: ["مدونة قانونية", "مقالات قانونية", "تأسيس شركة", "قانون الشركات السعودي", "محامي شركات", "استشارات قانونية"],
    openGraph: {
        title: "مكتب المحاماة | مدونة قانونية واستشارات احترافية",
        description: "مقالات قانونية متخصصة في تأسيس الشركات والأنظمة السعودية. دليلك الشامل للوعي القانوني.",
        url: "https://your-domain.com",
        siteName: "مكتب المحامية آلاء الرشيدي",
        locale: "ar_SA",
        type: "website",
    },
};

export default function Home() {
    return (
        <div className="pt-0"> {/* Removed padding because Hero handles its own spacing */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(heroSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
            />

            <HeroSection />
            <AboutSection />
            <ServicesSection />
            <BlogSection />
            <CTASection />
        </div>
    );
}
