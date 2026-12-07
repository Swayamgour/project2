"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useGetBlogBySlugQuery } from "../../redux/api";
import { resolvePlatformHref } from "../../lib/normalizeLink";
import Loader from "../../components/Loader";

function slugifyHeading(text = "") {
  return text
    .replace(/<[^>]*>/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

function addHeadingIdsAndExtractToc(html = "") {
  if (!html) return { htmlWithIds: "", toc: [] };
  const toc = [];
  const seen = new Map();

  const htmlWithIds = html.replace(
    /<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi,
    (full, tag, attrs, inner) => {
      const text = inner.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
      if (!text) return full;

      const existingIdMatch = attrs.match(/\sid=["']([^"']+)["']/i);
      let id = existingIdMatch ? existingIdMatch[1] : slugifyHeading(text) || "section";
      const count = seen.get(id) || 0;
      seen.set(id, count + 1);
      if (count > 0 && !existingIdMatch) {
        id = `${id}-${count}`;
      }

      toc.push({ id, text, level: tag.toLowerCase() });
      if (existingIdMatch) return full;
      return `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
    }
  );

  return { htmlWithIds, toc };
}

function BlogPost() {
  const getIcon = (iconName) => {
    const icons = {
      erp: <svg><use href="#i-erp" /></svg>,
      docs: <svg><use href="#i-docs" /></svg>,
      chart: <svg><use href="#i-chart" /></svg>,
      grid: <svg><use href="#i-grid" /></svg>,
      device: <svg><use href="#i-device" /></svg>,
      shield: <svg><use href="#i-shield" /></svg>,
      cloud: <svg><use href="#i-cloud" /></svg>,
      sales: <svg><use href="#i-sales" /></svg>,
    };
    return icons[iconName] || icons.chart;
  };

  const { slug } = useParams();
  const { data: blogPost, isLoading, isError } = useGetBlogBySlugQuery(slug);

  const { htmlWithIds, toc } = useMemo(
    () => addHeadingIdsAndExtractToc(blogPost?.data?.content || ""),
    [blogPost?.data?.content]
  );

  if (isLoading) {
    return <Loader />;
  }

  if (isError || !blogPost?.data) {
    return (
      <main id="main">
        <section className="svc-hero">
          <div className="wrap">
            <div className="error-state">Error loading blog post</div>
          </div>
        </section>
      </main>
    );
  }

  const { data, related } = blogPost;
  const {
    title,
    description,
    platform,
    service,
    industry,
    type,
    readTime,
    publishedAt,
    author,
    hero,
    platformLabel,
    serviceLabel,
    industryLabel,
    breadcrumb,
    takeaways,
    faqs = [],
  } = data;

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getIndustryLabel = () => {
    if (industryLabel) return industryLabel;
    if (industry === "healthcare") return "Healthcare";
    if (industry === "legal") return "Legal";
    if (industry === "professional-services") return "Professional Services";
    if (industry === "education") return "Education";
    if (industry === "retail-distribution") return "Retail & Distribution";
    return industry || "";
  };

  const getServiceLabel = () => {
    if (serviceLabel) return serviceLabel;
    if (service === "modern-work-automation") return "Modern Work & Automation";
    if (service === "data-ai-integration") return "Data, AI & Integration";
    if (service === "business-applications") return "Business Applications";
    return service || "";
  };

  const getPlatformLabel = () => {
    if (platformLabel) return platformLabel;
    if (platform === "sharepoint") return "SharePoint";
    if (platform === "fabric") return "Microsoft Fabric";
    if (platform === "d365-sales") return "Dynamics 365 Sales";
    return platform || "";
  };

  const getTypeLabel = () => {
    if (type === "Challenges") return "Challenges";
    if (type === "How-to guide") return "How-to guide";
    if (type === "Features") return "Features";
    return type || "";
  };

  const breadcrumbData = {
    current: breadcrumb?.current || getIndustryLabel() || title,
    parent: breadcrumb?.parent || "Insights",
    parentLink: breadcrumb?.parentLink || "/blog",
  };

  const heroData = hero || {
    eyebrow: [getPlatformLabel(), getTypeLabel()].filter(Boolean).join(" · "),
    title,
    lede: description,
    ctaPrimary: data.ctaPrimary || { text: "Talk to us about this", link: "/contact" },
    ctaSecondary: data.ctaSecondary || { text: "More insights", link: "/blog" },
    takeaways: takeaways || [],
  };

  const heroTakeaways = heroData.takeaways || takeaways || [];
  const validFaqs = Array.isArray(faqs) ? faqs.filter((f) => f?.question && f?.answer) : [];

  return (
    <main id="main">
      {/* Hero Section */}
      <section className="svc-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href={breadcrumbData.parentLink}>{breadcrumbData.parent}</Link>
            <span>/</span>
            <b>{breadcrumbData.current}</b>
          </nav>
          <div className="svc-hero-grid">
            <div>
              {heroData.eyebrow && <span className="eyebrow">{heroData.eyebrow}</span>}
              <h1>{heroData.title}</h1>
              <p className="lede">{heroData.lede}</p>
              <div className="svc-cta">
                <Link className="btn btn-primary" href="/contact">
                  {heroData.ctaPrimary?.text || "Talk to us about this"}
                  <svg><use href="#i-arrow-r" /></svg>
                </Link>
                <Link className="btn btn-ghost" href={heroData.ctaSecondary?.link || "/blog"}>
                  {heroData.ctaSecondary?.text || "More insights"}
                  <svg><use href="#i-arrow-r" /></svg>
                </Link>
              </div>
            </div>
            {heroTakeaways.length > 0 && (
              <aside className="glance">
                <h2>Key takeaways</h2>
                <ul>
                  {heroTakeaways.map((takeaway, index) => (
                    <li key={index}>
                      <svg><use href="#i-check" /></svg>
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section bg-paper">
        <article className="wrap">
          <div className="byline">
            <span className="bl-av"><svg><use href="#i-users" /></svg></span>
            <span><b>{author || "JJC Systems"}</b></span>
            {publishedAt && (
              <>
                <span className="sep">&middot;</span>
                <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
              </>
            )}
            <span className="sep">&middot;</span>
            <span>{readTime || "8 min read"}</span>
            {industry && (
              <>
                <span className="sep">&middot;</span>
                <span>
                  <Link href={`/blog?industry=${encodeURIComponent(industry)}`}>
                    {getIndustryLabel()}
                  </Link>
                </span>
              </>
            )}
            {service && (
              <>
                <span className="sep">&middot;</span>
                <span>
                  <Link href={`/blog?service=${encodeURIComponent(service)}`}>
                    {getServiceLabel()}
                  </Link>
                </span>
              </>
            )}
          </div>

          {toc.length >= 2 && (
            <nav
              aria-label="Table of contents"
              style={{
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                padding: "16px 20px",
                marginBottom: "28px",
                maxWidth: "720px",
              }}
            >
              <strong style={{ display: "block", marginBottom: "8px", fontSize: "0.95rem" }}>
                In this article
              </strong>
              <ul style={{ margin: 0, paddingLeft: "18px", display: "grid", gap: "6px" }}>
                {toc.map((item) => (
                  <li
                    key={item.id}
                    style={{ marginLeft: item.level === "h3" ? "16px" : 0 }}
                  >
                    <a href={`#${item.id}`}>{item.text}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {htmlWithIds && (
            <div className="art" dangerouslySetInnerHTML={{ __html: htmlWithIds }} />
          )}

          {validFaqs.length > 0 && (
            <div className="faq-group" style={{ marginTop: "48px" }}>
              <h2>Frequently asked questions</h2>
              <div className="faq">
                {validFaqs.map((faq, idx) => (
                  <details key={idx}>
                    <summary>
                      {faq.question}
                      <span className="pm"></span>
                    </summary>
                    <div className="ans">
                      <p>{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          )}
        </article>
      </section>

      {/* CTA Section */}
      <section className="section bg-mist">
        <div className="wrap">
          <div className="cta-band reveal">
            <div>
              <h2>Recognise the problem?</h2>
              <p>
                If this describes your situation, tell us where it hurts most. We will tell you
                what it would realistically take to fix in your environment, what we would measure,
                and whether we think it is worth doing at all.
              </p>
            </div>
            <div className="cta-actions">
              <Link className="btn btn-primary" href="/contact">
                Request a consultation <svg><use href="#i-arrow-r" /></svg>
              </Link>
              {platform ? (
                <Link className="btn btn-ghost" href={resolvePlatformHref(platform)}>
                  See our {getPlatformLabel()} page <svg><use href="#i-arrow-r" /></svg>
                </Link>
              ) : (
                <Link className="btn btn-ghost" href="/platforms">
                  Explore our platforms <svg><use href="#i-arrow-r" /></svg>
                </Link>
              )}
              <small>We reply to every message within one business day.</small>
            </div>
          </div>

          {/* Related Articles */}
          {related && related.length > 0 && (
            <>
              <div className="sec-head reveal" style={{ marginTop: "clamp(52px,7vw,86px)" }}>
                <span className="eyebrow">Keep reading</span>
                <h2 className="h-sec wide">Related articles</h2>
              </div>
              <div className="rel-posts">
                {related.map((post) => {
                  const postPlatform = post.platformLabel || post.platform || "";
                  const postIndustry = post.industryLabel || post.industry || "";
                  const postIcon = post.icon || "docs";

                  return (
                    <article
                      key={post._id}
                      className="bpost"
                      data-platform={post.platform}
                      data-service={post.service}
                      data-industry={post.industry}
                    >
                      <Link className="bimg" href={`/blog/${post.slug}`} aria-label={post.title}>
                        {!post?.featureImage ? (
                          <>
                            <svg><use href={`#i-${postIcon}`} /></svg>
                            <span className="plat">{postPlatform}</span>
                          </>
                        ) : (
                          <Image
                            src={post.featureImage}
                            alt={post?.imageAlt || post?.title || "Blog article"}
                            width={800}
                            height={450}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          />
                        )}
                      </Link>
                      <div className="bbody">
                        <div className="bmeta">
                          {postIndustry && <span className="tag ind">{postIndustry}</span>}
                          <span className="tag typ">{post.type || "Article"}</span>
                        </div>
                        <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                        <p>{post.description}</p>
                        <div className="bfoot">
                          <span>
                            {post.publishedAt && (
                              <>
                                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                                {" · "}
                              </>
                            )}
                            {post.readTime || "8 min read"}
                          </span>
                          <Link className="link-more" href={`/blog/${post.slug}`}>
                            Read <svg><use href="#i-arrow-r" /></svg>
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default BlogPost;
