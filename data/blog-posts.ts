export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    description: string;
    image: string;
    date: string;
    author: {
        name: string;
        avatar: string;
        role: string;
        bio: string;
    };
    category: {
        name: string;
        slug: string;
        color: string;
    };
    readTime: string;
    content?: string; // HTML content for detail page
}

export const blogPosts: BlogPost[] = [
    {
        id: "llc-guide",
        slug: "guide-to-llc-formation",
        title: "دليلك الشامل لتأسيس شركة ذات مسؤولية محدودة في السعودية 2024",
        description: "تعرف على الخطوات القانونية الكاملة لتأسيس شركة ذات مسؤولية محدودة، المستندات المطلوبة، والتكاليف وفقاً لأحدث التعديلات.",
        image: "/artifacts/llc_formation_guide.svg",
        date: "2024-02-05",
        author: {
            name: "المحامي أحمد السعيد",
            avatar: "",
            role: "محامي متخصص في القانون التجاري",
            bio: "خبرة تزيد عن 12 عاماً في تأسيس الشركات والاستشارات القانونية التجارية"
        },
        category: {
            name: "القانون التجاري",
            slug: "commercial-law",
            color: "#3b82f6"
        },
        readTime: "8 دقائق"
    },
    {
        id: "companies-law",
        slug: "saudi-companies-law-updates",
        title: "أهم التغييرات في نظام الشركات السعودي الجديد",
        description: "تحليل شامل لأبرز التعديلات في نظام الشركات الجديد وكيف تؤثر على المنشآت الصغيرة والمتوسطة في المملكة.",
        image: "/artifacts/saudi_companies_law.svg",
        date: "2024-01-20",
        author: {
            name: "المحامية آلاء الرشيدي",
            avatar: "",
            role: "محامية متخصصة في قانون الشركات",
            bio: "خبرة قانونية واسعة في مجال الشركات والاستثمار"
        },
        category: {
            name: "قانون الشركات",
            slug: "companies-law",
            color: "#8b5cf6"
        },
        readTime: "6 دقائق"
    },
    {
        id: "real-estate-rights",
        slug: "real-estate-rights-guide",
        title: "حقوق المستأجر والمالك في عقود الإيجار الموحدة",
        description: "كل ما تحتاج معرفته عن التزامات الأطراف في عقد الإيجار الموحد وكيفية حل النزاعات العقارية الشائعة.",
        image: "/artifacts/real_estate_rights.svg",
        date: "2024-01-10",
        author: {
            name: "المحامي محمد العتيبي",
            avatar: "",
            role: "محامي متخصص في القانون العقاري",
            bio: "متخصص في النزاعات العقارية والتوثيق العقاري"
        },
        category: {
            name: "القانون العقاري",
            slug: "real-estate-law",
            color: "#10b981"
        },
        readTime: "7 دقائق"
    }
];

export function getPostBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find(post => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, limit: number = 3): BlogPost[] {
    return blogPosts
        .filter(post => post.slug !== currentSlug)
        .slice(0, limit);
}
