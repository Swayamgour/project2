"use client";

import React from "react";
import HeroSection from "../../components/HeroSection";
import { FAQ_GROUPS } from "../../config/faqData";

function FAQ() {
  const breadcrumbs = [
    { label: "Home", link: "/" },
    { label: "FAQ" },
  ];

  const hero = {
    eyebrow: "Frequently Asked Questions",
    heading: "The questions you would ask on a call, answered here",
    lede: "If a question you care about is not here, submit it from the contact form. We will answer it.",
    primaryCtaText: "Ask us something else",
    primaryCtaLink: "/contact",
    secondaryCtaText: "Read our approach",
    secondaryCtaAnchor: "/why-us/our-approach",
    glance: {
      title: "How to use this page",
      items: [
        "Grouped and can be scrolled by what you are trying to find out",
        "Written as we would answer on a call, not as marketing copy",
        "Includes when we would tell you not to hire us",
        "Ask anything not covered, and we will answer",
      ],
    },
  };

  return (
    <main id="main">
      <HeroSection hero={hero} breadcrumbs={breadcrumbs} />

      <nav className="svc-subnav" aria-label="On this page">
        <div className="wrap">
          {FAQ_GROUPS.map((group) => (
            <a key={group.id} href={`#${group.id}`}>
              {group.title}
            </a>
          ))}
          <a className="subnav-cta link-more" href="/contact">
            Talk to us <svg><use href="#i-arrow-r" /></svg>
          </a>
        </div>
      </nav>

      <section className="section bg-paper">
        <div className="wrap" style={{ maxWidth: "920px" }}>
          <div className="sec-head reveal">
            <span className="eyebrow">Before you get in touch</span>
            <h2 className="h-sec wide">The questions people actually ask</h2>
            <p className="lede">These are the questions we get asked most often in first conversations.</p>
          </div>

          {FAQ_GROUPS.map((group) => (
            <div className="faq-group reveal" id={group.id} key={group.id}>
              <h3>{group.title}</h3>
              <p>{group.subtitle}</p>
              <div className="faq">
                {group.items.map((item) => (
                  <details key={item.question}>
                    <summary>
                      {item.question}
                      <span className="pm"></span>
                    </summary>
                    <div className="ans">
                      {item.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap">
          <div className="cta-band reveal">
            <div>
              <h2>Not covered above?</h2>
              <p>Please fill out the contact form below with your question. We will answer it.</p>
            </div>
            <div className="cta-actions">
              <a className="btn btn-primary" href="/contact">
                Ask your question <svg><use href="#i-arrow-r" /></svg>
              </a>
              <a className="btn btn-ghost" href="/why-us/onboarding-guide">
                See the onboarding guide <svg><use href="#i-arrow-r" /></svg>
              </a>
              <small>We reply to every message within one business day.</small>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default FAQ;
