import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { BLOG_POSTS } from "@/lib/blog-data";
import { ArrowLeft, Search, Calendar, Clock, ArrowRight, Sparkles } from "lucide-react";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "AI Engineering & Agentic Workflows Blog — Abishek Nookathoti" },
      {
        name: "description",
        content: "Insights on building autonomous AI agents, multi-agent systems with LangGraph, production-grade RAG pipelines, and full-stack AI development."
      },
      { name: "keywords", content: "AI Blog, LangGraph, Agentic AI, Multi-Agent Systems, RAG, Web Development, Full Stack AI" },
      // OpenGraph
      { property: "og:title", content: "AI Engineering & Agentic Workflows Blog — Abishek Nookathoti" },
      { property: "og:description", content: "Expert insights on Agentic AI, LangGraph, vector search, and full-stack systems." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theabishek.com/blog" },
      { property: "og:image", content: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80" },
      // Twitter
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "AI Engineering & Agentic AI Blog" },
      { name: "twitter:description", content: "Deep dives on building autonomous multi-agent applications." }
    ],
    links: [
      { rel: "canonical", href: "https://theabishek.com/blog" }
    ]
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(BLOG_POSTS.map(p => p.category)))];

  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(search.toLowerCase()) ||
                          post.content.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Schema structured JSON-LD data for Google search crawling
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Abishek Nookathoti AI Engineering Blog",
    "description": "Deep-dives into building autonomous AI agents, multi-agent systems, LangGraph orchestration, and RAG pipelines.",
    "publisher": {
      "@type": "Person",
      "name": "Abishek Nookathoti",
      "jobTitle": "AI Full Stack & Agentic AI Engineer"
    },
    "blogPost": BLOG_POSTS.map(post => ({
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.excerpt,
      "datePublished": post.date,
      "mainEntityOfPage": `https://theabishek.com/blog/${post.id}`,
      "author": {
        "@type": "Person",
        "name": post.author.name
      }
    }))
  };

  return (
    <div className="relative min-h-screen text-foreground py-28 px-6 sm:px-10 lg:px-16 overflow-hidden">
      {/* Background Starfield/Nebula (Matching main site background styling) */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-20"
        style={{ background: "var(--gradient-nebula)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background: "radial-gradient(ellipse at center, transparent 45%, oklch(0.08 0.005 270 / 70%) 100%)",
        }}
      />

      {/* JSON-LD Script injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-5xl">
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-cream mb-12 group"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Portfolio
        </Link>

        {/* Title */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-ion">
            <span className="font-mono">BLOG</span>
            <span className="h-px w-10 bg-ion/40" />
            Insights & Guides
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-cream">
            The Agentic <span className="text-cream-gradient">Logs.</span>
          </h1>
          <p className="max-w-xl text-muted-foreground mt-2">
            Weekly logs detailing multi-agent architectures, production RAG parameters, developer tooling, and scaling autonomous LLM infrastructure.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border/40 pb-8">
          {/* Search Box */}
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
            <input
              type="text"
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border border-border bg-white/[0.03] pl-10 pr-4 py-2.5 text-sm text-cream placeholder:text-muted-foreground/60 outline-none transition-all focus:border-ion/40 focus:bg-white/[0.05] focus:shadow-[0_0_20px_rgba(130,182,255,0.08)]"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-mono transition-all ${
                  activeCategory === cat
                    ? "bg-cream text-background font-semibold"
                    : "border border-border bg-white/[0.02] text-cream/70 hover:bg-white/[0.05]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Posts Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <article
                key={post.id}
                className="glass-card group flex flex-col rounded-3xl p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-ion">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                  </div>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-cream group-hover:text-cream-gradient leading-tight">
                  <Link to="/blog/$postId" params={{ postId: post.id }}>
                    {post.title}
                  </Link>
                </h2>
                
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>

                <div className="mt-6 pt-6 border-t border-border/40 flex items-center justify-between mt-auto">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>

                  <Link
                    to="/blog/$postId"
                    params={{ postId: post.id }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cream hover:text-ion transition-colors group/link"
                  >
                    Read article
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))
          ) : (
            <div className="col-span-full py-16 text-center">
              <Sparkles className="h-8 w-8 text-ion/40 mx-auto animate-pulse" />
              <p className="mt-4 text-sm text-muted-foreground">
                No articles matching your search query.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
