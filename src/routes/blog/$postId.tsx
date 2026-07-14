import { createFileRoute, Link, useLoaderData } from "@tanstack/react-router";
import { BLOG_POSTS, type BlogPost } from "@/lib/blog-data";
import { ArrowLeft, Calendar, Clock, Share2, Twitter, Linkedin, Check } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/blog/$postId")({
  loader: ({ params }) => {
    const post = BLOG_POSTS.find((p) => p.id === params.postId);
    if (!post) {
      throw new Error("Article not found");
    }
    return post as BlogPost;
  },
  head: ({ loaderData }) => {
    const post = loaderData as BlogPost;
    if (!post || !post.seo) return {};
    return {
      meta: [
        { title: `${post.seo.title} — Abishek Nookathoti` },
        { name: "description", content: post.seo.description },
        { name: "keywords", content: post.seo.keywords.join(", ") },
        { name: "author", content: post.author.name },
        // OpenGraph (Facebook/LinkedIn)
        { property: "og:title", content: post.seo.title },
        { property: "og:description", content: post.seo.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `https://theabishek.com/blog/${post.id}` },
        { property: "og:image", content: post.seo.ogImage },
        { property: "article:published_time", content: new Date(post.date).toISOString() },
        { property: "article:author", content: post.author.name },
        // Twitter Card
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: post.seo.title },
        { name: "twitter:description", content: post.seo.description },
        { name: "twitter:image", content: post.seo.ogImage }
      ],
      links: [
        { rel: "canonical", href: `https://theabishek.com/blog/${post.id}` }
      ]
    };
  },
  component: BlogPostDetail,
});

function BlogPostDetail() {
  const post = useLoaderData({ from: "/blog/$postId" });
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Structured Schema data (JSON-LD) for Search Engines to rank highly and enable rich snippets
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": post.seo.schemaType,
    "headline": post.title,
    "image": [post.seo.ogImage],
    "datePublished": new Date(post.date).toISOString(),
    "dateModified": new Date(post.date).toISOString(),
    "author": [{
      "@type": "Person",
      "name": post.author.name,
      "jobTitle": post.author.role,
      "url": "https://theabishek.com"
    }],
    "publisher": {
      "@type": "Organization",
      "name": "Abishek Nookathoti Portfolio",
      "logo": {
        "@type": "ImageObject",
        "url": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150"
      }
    },
    "description": post.seo.description,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://theabishek.com/blog/${post.id}`
    }
  };

  // Simple clean markdown parser to avoid external package weight
  const renderContent = (text: string) => {
    const lines = text.split("\n");
    let inCodeBlock = false;
    let codeContent: string[] = [];
    let codeLanguage = "";

    return lines.map((line, idx) => {
      // Code Blocks
      if (line.trim().startsWith("```")) {
        if (inCodeBlock) {
          inCodeBlock = false;
          const displayCode = codeContent.join("\n");
          codeContent = [];
          return (
            <pre key={idx} className="bg-black/60 border border-border/80 rounded-2xl p-5 my-6 font-mono text-xs overflow-x-auto text-cream/90 select-all leading-relaxed shadow-inner">
              <code className={`language-${codeLanguage}`}>{displayCode}</code>
            </pre>
          );
        } else {
          inCodeBlock = true;
          codeLanguage = line.trim().replace("```", "");
          return null;
        }
      }

      if (inCodeBlock) {
        codeContent.push(line);
        return null;
      }

      // Headers (H2)
      if (line.trim().startsWith("## ")) {
        return (
          <h2 key={idx} className="font-display text-2xl sm:text-3xl font-bold text-cream mt-8 mb-4 tracking-tight">
            {line.replace("## ", "")}
          </h2>
        );
      }

      // Headers (H3)
      if (line.trim().startsWith("### ")) {
        return (
          <h3 key={idx} className="font-display text-xl sm:text-2xl font-bold text-cream mt-6 mb-3 tracking-tight">
            {line.replace("### ", "")}
          </h3>
        );
      }

      // Unordered List Items
      if (line.trim().startsWith("* ")) {
        const cleanItem = line.trim().replace("* ", "");
        // Format bold text inside items
        return (
          <li key={idx} className="ml-6 list-disc text-muted-foreground text-sm sm:text-base leading-relaxed mb-2.5">
            {parseInlineStyles(cleanItem)}
          </li>
        );
      }

      // Numbered List Items
      if (/^\d+\.\s+/.test(line.trim())) {
        const cleanItem = line.trim().replace(/^\d+\.\s+/, "");
        return (
          <li key={idx} className="ml-6 list-decimal text-muted-foreground text-sm sm:text-base leading-relaxed mb-2.5">
            {parseInlineStyles(cleanItem)}
          </li>
        );
      }

      // Horizontal Rule
      if (line.trim() === "---") {
        return <hr key={idx} className="border-border/40 my-8" />;
      }

      // Empty Lines
      if (line.trim() === "") {
        return <div key={idx} className="h-4" />;
      }

      // Paragraphs
      return (
        <p key={idx} className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-4">
          {parseInlineStyles(line)}
        </p>
      );
    });
  };

  // Inline formatting helper (matches bold **text** and inline `code`)
  const parseInlineStyles = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i} className="text-cream font-semibold">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return <code key={i} className="font-mono text-xs bg-white/[0.06] border border-border/40 rounded px-1.5 py-0.5 text-ion">{part.slice(1, -1)}</code>;
      }
      return part;
    });
  };

  const shareText = encodeURIComponent(`Check out this article: ${post.title}`);
  const shareUrl = encodeURIComponent(typeof window !== "undefined" ? window.location.href : `https://theabishek.com/blog/${post.id}`);

  return (
    <div className="relative min-h-screen text-foreground py-28 px-6 sm:px-10 lg:px-16 overflow-hidden">
      {/* Background Starfield/Nebula */}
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

      <article className="mx-auto max-w-3xl">
        {/* Back Link */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-cream mb-10 group"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Articles
        </Link>

        {/* Categories, Date, Read Time */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-border/80 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ion">
            {post.category}
          </span>
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {post.date}
            </span>
            <span className="text-border/40">•</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-cream mt-6 leading-[1.05]">
          {post.title}
        </h1>

        {/* Author details */}
        <div className="flex items-center justify-between border-b border-border/40 py-6 my-8">
          <div className="flex items-center gap-3">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="h-10 w-10 rounded-full border border-border"
            />
            <div>
              <div className="text-sm font-semibold text-cream">{post.author.name}</div>
              <div className="text-xs text-muted-foreground font-mono">{post.author.role}</div>
            </div>
          </div>

          {/* Social shares */}
          <div className="flex items-center gap-2">
            <a
              href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
              target="_blank"
              rel="noreferrer"
              className="glass inline-flex h-9 w-9 items-center justify-center rounded-full text-cream hover:text-ion transition-colors"
              title="Share on X (Twitter)"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
              target="_blank"
              rel="noreferrer"
              className="glass inline-flex h-9 w-9 items-center justify-center rounded-full text-cream hover:text-ion transition-colors"
              title="Share on LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <button
              onClick={handleCopyLink}
              className="glass inline-flex h-9 w-9 items-center justify-center rounded-full text-cream hover:text-ion transition-colors"
              title="Copy link"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Share2 className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Blog Post Cover Image */}
        <div className="relative h-64 sm:h-[22rem] w-full overflow-hidden rounded-3xl mb-10 border border-border/40">
          <img
            src={post.seo.ogImage}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>

        {/* Body Text */}
        <div className="prose prose-invert max-w-none prose-headings:font-display">
          {renderContent(post.content)}
        </div>

        {/* Share Section at bottom */}
        <div className="mt-12 pt-8 border-t border-border/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            Liked this post? Share it with your developer network.
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
              target="_blank"
              rel="noreferrer"
              className="glass-card flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-cream hover:bg-white/[0.06] transition-colors"
            >
              <Twitter className="h-3.5 w-3.5 text-ion" /> Share on X
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
              target="_blank"
              rel="noreferrer"
              className="glass-card flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-cream hover:bg-white/[0.06] transition-colors"
            >
              <Linkedin className="h-3.5 w-3.5 text-ion" /> Share on LinkedIn
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
