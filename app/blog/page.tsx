import Image from "next/image";
import Link from "next/link";
import { BookOpen, Clock, ArrowRight, Search } from "lucide-react";
import { BLOG_POSTS } from "@/constants";

export const metadata = {
  title: "Automotive Technical Journal & Engineering Guides",
  description: "Read in-depth automotive technical guides on Porsche borescope testing, carbon ceramic brakes, and ceramic coating maintenance.",
};

export default function BlogPage() {
  return (
    <div className="pt-28 pb-24 bg-slate-950 text-white min-h-screen">
      
      {/* Header */}
      <section className="py-12 text-center max-w-4xl mx-auto px-4 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-bold uppercase tracking-wider">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Technical Engineering Insights</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
          AUTOMOTIVE <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-200">JOURNAL</span>
        </h1>
        <p className="text-slate-300 text-base max-w-2xl mx-auto">
          Deep-dive guides written by our certified master engineers on diagnostic telemetry and supercar care.
        </p>
      </section>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="glass-panel rounded-3xl border border-white/15 overflow-hidden flex flex-col justify-between hover:border-sky-400/50 transition-all duration-300 group shadow-2xl"
            >
              <div>
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-900/90 text-xs font-semibold text-sky-400 border border-sky-500/30 uppercase tracking-wider backdrop-blur-md">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      {post.readTime}
                    </span>
                    <span>•</span>
                    <span>{post.publishDate}</span>
                  </div>

                  <h2 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-white/10 mt-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative w-8 h-8 rounded-full overflow-hidden border border-sky-400">
                    <Image
                      src={post.author.avatar}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white">{post.author.name}</h3>
                    <p className="text-[10px] text-slate-400">{post.author.role}</p>
                  </div>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="px-4 py-2 rounded-xl bg-sky-500/10 hover:bg-sky-500 text-sky-400 hover:text-slate-950 font-bold text-xs flex items-center gap-1 transition-colors border border-sky-500/30"
                >
                  <span>Read</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

    </div>
  );
}
