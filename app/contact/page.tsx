import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";

export const metadata = {
    title: "تواصل معنا | مكتب المحاماة",
    description: "نحن هنا لخدمتكم والإجابة على استفساراتكم القانونية. تواصل معنا الآن.",
};

export default function ContactPage() {
    return (
        <>
            <ContactHero />

            <div className="container mx-auto px-6 md:px-12 lg:px-24 -mt-10 relative z-20 pb-20">
                <ContactInfo />
                <ContactForm />
            </div>
        </>
    );
}
