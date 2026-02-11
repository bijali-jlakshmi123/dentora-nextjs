import { blogPostItems, blogPostPageItems } from "@/data/data";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import NewsletterForm from "@/components/NewsletterForm";
import {
  RiCalendarLine,
  RiTimeLine,
  RiArrowLeftLine,
  RiShareForwardLine,
  RiFacebookCircleFill,
  RiTwitterXFill,
  RiLinkedinBoxFill,
  RiLinksLine,
} from "@remixicon/react";

// Combine both blog lists to search for the post
const allBlogPosts = [...blogPostItems, ...blogPostPageItems];

interface BlogPostProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  return allBlogPosts.map((post) => ({
    id: post.id.toString(),
  }));
}

export default async function BlogPost({ params }: BlogPostProps) {
  const { id } = await params;
  const post = allBlogPosts.find((item) => item.id.toString() === id);

  if (!post) {
    notFound();
  }

  // Find related posts (excluding current one)
  const relatedPosts = allBlogPosts
    .filter((p) => p.id !== post.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  return (
    <article className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[60vh] min-h-[500px] w-full bg-gray-900">
        <Image
          src={post.img}
          alt={post.title}
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent">
          <div className="container h-full flex flex-col justify-end pb-16 md:pb-24">
            <Link
              href="/blog"
              className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors text-sm font-medium tracking-wide uppercase"
            >
              <RiArrowLeftLine className="mr-2 w-5 h-5" /> Back to Blog
            </Link>

            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-4 text-white/90 mb-6 text-sm md:text-base">
                <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Dental Health
                </span>
                <span className="flex items-center gap-1.5">
                  <RiCalendarLine className="w-4 h-4" /> {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <RiTimeLine className="w-4 h-4" /> 5 min read
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                {post.title}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar - Share & Author (Desktop) */}
          <div className="hidden lg:block lg:col-span-1 lg:sticky lg:top-32 h-fit space-y-8">
            <div className="flex flex-col items-center gap-4">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest text-center">
                Share
              </p>
              <button className="p-3 rounded-full bg-gray-50 text-gray-600 hover:bg-[#1877F2] hover:text-white transition-all shadow-sm">
                <RiFacebookCircleFill className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-full bg-gray-50 text-gray-600 hover:bg-black hover:text-white transition-all shadow-sm">
                <RiTwitterXFill className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-full bg-gray-50 text-gray-600 hover:bg-[#0A66C2] hover:text-white transition-all shadow-sm">
                <RiLinkedinBoxFill className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-full bg-gray-50 text-gray-600 hover:bg-primary-600 hover:text-white transition-all shadow-sm">
                <RiLinksLine className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-7">
            <div
              className="prose prose-lg md:prose-xl prose-headings:font-bold prose-headings:text-gray-900 prose-p:text-gray-600 prose-p:leading-relaxed prose-a:text-primary-600 prose-img:rounded-2xl max-w-none"
              dangerouslySetInnerHTML={{
                __html: post.content,
              }}
            />

            {/* Mobile Share */}
            <div className="flex lg:hidden items-center justify-between py-8 mt-12 border-t border-b border-gray-100">
              <span className="font-bold text-gray-900 flex items-center gap-2">
                <RiShareForwardLine className="w-5 h-5" /> Share this article
              </span>
              <div className="flex gap-2">
                <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:text-[#1877F2]">
                  <RiFacebookCircleFill className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:text-black">
                  <RiTwitterXFill className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:text-[#0A66C2]">
                  <RiLinkedinBoxFill className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-16">
              <NewsletterForm />
            </div>
          </div>

          {/* Sidebar - Related Posts */}
          <div className="lg:col-span-4 space-y-12 pl-0 lg:pl-8">
            <div className="sticky top-32">
              <h3 className="text-xl font-bold text-gray-900 mb-8 pb-4 border-b border-gray-100">
                Related Articles
              </h3>
              <div className="space-y-8">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    href={`/blog/${relatedPost.id}`}
                    key={relatedPost.id}
                    className="group flex flex-col gap-4"
                  >
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-100">
                      <Image
                        src={relatedPost.img}
                        alt={relatedPost.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-xs text-primary-600 font-semibold mb-2 uppercase tracking-wider">
                        <span>Article</span>
                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                        <span>{relatedPost.date}</span>
                      </div>
                      <h4 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors leading-snug">
                        {relatedPost.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
