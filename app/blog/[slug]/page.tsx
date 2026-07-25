import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ArrowLeft, Calendar, Share2, ShieldCheck, User } from "lucide-react";
import { BLOG_POSTS } from "@/constants";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="pt-28 pb-24 bg-slate-950 text-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Back button */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Technical Journal</span>
        </Link>

        {/* Title Header */}
        <div className="space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 font-mono text-xs font-bold uppercase">
            {post.category}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2 border-t border-b border-white/10 py-3">
            <div className="flex items-center gap-2">
              <div className="relative w-7 h-7 rounded-full overflow-hidden border border-sky-400">
                <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
              </div>
              <span className="font-bold text-white">{post.author.name} ({post.author.role})</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              {post.readTime}
            </div>
            <span>•</span>
            <div>{post.publishDate}</div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="relative h-96 w-full rounded-3xl overflow-hidden glass-panel border border-white/15 shadow-2xl">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Article Body */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/15 space-y-6 text-slate-200 leading-relaxed text-base">
          <p className="text-lg font-medium text-white italic border-l-4 border-sky-400 pl-4 py-1">
            "{post.excerpt}"
          </p>
          <p>{post.content}</p>
          <p>
            When diagnosing telemetry signals or cylinder scoring under microscope borescope inspection, our master technicians prioritize root-cause prevention rather than cosmetic fixes. Modern engines require precise thermal management and factory torque tolerances.
          </p>

          <div className="p-6 rounded-2xl bg-slate-900 border border-sky-500/30 space-y-2 mt-8">
            <h3 className="font-bold text-sky-400 text-sm uppercase flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              Key Engineering Takeaway
            </h3>
            <p className="text-xs text-slate-300">
              Never skip annual borescope diagnostic checks or oil analysis when operating high-revving twin-turbo engines. Preserving oil film strength prevents catastrophic cylinder wall wear.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
