"use client";

import React, { use } from "react";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/blog/Breadcrumb";
import BlogHero from "@/components/blog/BlogHero";
import BlogSidebar from "@/components/blog/BlogSidebar";
import BlogContent from "@/components/blog/BlogContent";
import RelatedPosts from "@/components/blog/RelatedPosts";
import { supabase } from "@/lib/supabase";

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const [post, setPost] = React.useState<any>(null);
    const [relatedPosts, setRelatedPosts] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        async function fetchPostData() {
            try {
                // Fetch Post
                const { data: postData, error: postError } = await supabase
                    .from('posts')
                    .select(`
                        *,
                        author:authors(*),
                        category:categories(*)
                    `)
                    .eq('slug', slug)
                    .single();

                if (postError || !postData) {
                    console.error('Error fetching post:', postError);
                    setLoading(false);
                    return;
                }

                setPost(postData);

                // Fetch Related Posts
                const { data: relatedData } = await supabase
                    .from('posts')
                    .select(`
                        id,
                        title,
                        slug,
                        image,
                        date,
                        category:categories(name)
                    `)
                    .neq('id', postData.id)
                    .limit(3);

                if (relatedData) {
                    setRelatedPosts(relatedData);
                }

            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }

        fetchPostData();
    }, [slug]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-gold"></div>
            </div>
        );
    }

    if (!post) {
        notFound();
    }

    // TOC is currently not generated dynamically for Supabase content
    const toc: { title: string; id: string }[] = [];

    return (
        <div className="min-h-screen bg-[var(--background)] pb-20 transition-colors duration-500">
            {/* Minimal Header for Mobile is handled by global Header component logic now */}

            {/* Breadcrumb - Hidden on mobile for cleaner look, visible on md+ */}
            <div className="hidden md:block pt-24 pb-8 container mx-auto px-6 md:px-12 lg:px-24">
                <Breadcrumb
                    items={[
                        { label: "المدونة", href: "/blog" },
                        { label: post.title, href: `/blog/${slug}` }
                    ]}
                />
            </div>

            {/* Mobile: Top Spacer */}
            <div className="md:hidden h-20" />

            <article className="container mx-auto px-4 md:px-12 lg:px-24">
                {/* Hero Section */}
                <BlogHero post={{
                    category: post.category,
                    title: post.title,
                    subtitle: post.description,
                    featuredImage: { src: post.image || '/placeholder.jpg', alt: post.title },
                    meta: {
                        publishDate: post.date,
                        readTime: post.read_time,
                        author: { name: post.author.name }
                    }
                }} />

                {/* Main Content Layout */}
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mt-8 md:mt-16 items-start">

                    {/* Content Column (Full width mobile, Left in LTR / Right in RTL on desktop) */}
                    <div className="w-full lg:flex-1 order-1">
                        <BlogContent content={post.content} />

                        {/* Mobile: Author Card & Share (Moved from Sidebar for mobile flow) */}
                        <div className="lg:hidden mt-12 pt-8 border-t border-gray-100 dark:border-white/10">
                            <h3 className="text-xl font-bold mb-6 text-brand-blue dark:text-brand-gold">عن الكاتب</h3>
                        </div>
                    </div>

                    {/* Sidebar Column (Bottom on mobile, Side on desktop) */}
                    <div className="w-full lg:w-[320px] order-2 shrink-0">
                        <BlogSidebar
                            author={post.author}
                            toc={toc}
                            relatedPosts={relatedPosts.map(p => ({ title: p.title, href: `/blog/${p.slug}` }))}
                        />
                    </div>

                </div>

                {/* Related Posts Section (Full width bottom) */}
                <div className="mt-20 border-t border-gray-100 dark:border-white/5 pt-12">
                    <RelatedPosts posts={relatedPosts.map(p => ({
                        title: p.title,
                        image: p.image || '/placeholder.jpg',
                        date: p.date,
                        href: `/blog/${p.slug}`,
                        category: p.category?.name
                    }))} />
                </div>
            </article>
        </div>
    );
}
