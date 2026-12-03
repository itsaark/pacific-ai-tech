import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Phone } from "lucide-react";

import { BookingScheduler } from "@/components/booking-scheduler";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ConsultationForm } from "@/components/consultation-form";
import { caseStudies } from "@/lib/case-studies";
import {
  bookingPageUrl,
  businessPhone,
  businessPhoneDisplay,
  businessPhoneHref,
  businessId,
  contactEmail,
  greaterPortlandSchemaAreas,
  greaterPortlandServiceAreas,
  portlandAssessmentId,
  regionalConsultingPath,
  schedulerEmbedUrl,
  schedulerProvider,
  schedulerUrl,
  serviceDescription,
  siteUrl,
  websiteId,
} from "@/lib/site";

const assessmentLink = `#${portlandAssessmentId}`;
const pageDescription =
  "Portland AI consulting for small businesses that want to answer customers faster and spend less time on repeat tasks. Book a free 30-min assessment.";

export const metadata: Metadata = {
  title: "Portland AI Consultant for Small Businesses",
  description: pageDescription,
  alternates: {
    canonical: "/portland-ai-consultant",
  },
  keywords: [
    "Portland AI consultant",
    "AI consultant Portland Oregon",
    "AI consulting Portland",
    "business AI consulting Portland",
    "AI workflow implementation Portland",
    "business AI training Portland",
    "Greater Portland AI consultant",
    "small business AI consultant Portland",
    "AI automation consultant Portland",
    "Vancouver WA AI consultant",
    "Beaverton AI consultant",
    "Hillsboro AI consultant",
    "Lake Oswego AI consultant",
  ],
  openGraph: {
    title: "Portland AI Consultant for Small Businesses",
    description: pageDescription,
    url: "/portland-ai-consultant",
    siteName: "Pacific AI Tech",
    type: "website",
    images: [
      {
        url: "/pacific-ai-tech/img/bridge.jpeg",
        width: 1280,
        height: 854,
        alt: "Portland bridge representing Pacific AI Tech's Greater Portland AI consulting service area",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portland AI Consultant for Small Businesses",
    description: pageDescription,
    images: ["/pacific-ai-tech/img/bridge.jpeg"],
  },
};

const services = [
  {
    title: "Spend less time on repeat tasks",
    description:
      "We set up tools that can sort incoming messages, draft replies, or update spreadsheets using the computers and accounts your business already approves.",
  },
  {
    title: "Pick a task worth automating",
    description:
      "We look at where your team loses time and help you choose a manageable first project, from following up with customers to preparing invoices and reports.",
  },
  {
    title: "Owner and team training",
    description:
      "Your team practices using the tools on real work, including how to review drafts, change instructions, and pause the tools when needed.",
  },
];

const requestPatterns = [
  "Which task could save us the most time each week?",
  "Can AI draft customer replies for our team to review before sending?",
  "Can we do this with the tools our team already uses?",
  "Can you train our team on the work we do every day?",
];

const differentiators = [
  {
    title: "Work with the tools you already use",
    description:
      "We start with the computers, inboxes, files, and accounts your company already approves.",
  },
  {
    title: "Know how to run it yourself",
    description:
      "We teach you how to check the work, make changes, and pause tasks on your own.",
  },
  {
    title: "See the plan and price up front",
    description:
      "Your proposal explains what we’ll build, which steps your team will approve, how we’ll train and support you, how long it will take, and what it will cost.",
  },
];

const featuredProofDescriptions: Record<string, string> = {
  "northbank-home-inspection-ai-automation":
    "A solo home inspector can capture missed calls and answer questions about inspection reports while staying focused on the job.",
  "dental-practice-ai-voice-receptionist":
    "A Vancouver dental practice answers calls around the clock, books and reschedules visits, and directs urgent calls to staff.",
};

const featuredProof = caseStudies.flatMap((study) => {
  const description = featuredProofDescriptions[study.slug];
  if (!description) return [];

  return [
    {
      title: study.clientLabel,
      description,
      href: `/case-studies/${study.slug}`,
      label: `Read the ${study.clientLabel} case study`,
    },
  ];
});

const introCallSteps = [
  {
    title: "Bring one task that takes too much time",
    description:
      "Think of something your team does over and over, like replying to the same customer questions or copying numbers into reports.",
  },
  {
    title: "Meet with the founder",
    description:
      "Aark will ask how you do that task today, where you get stuck, and which steps your team needs to approve.",
  },
  {
    title: "Leave with a clear next step",
    description:
      "Aark will tell you whether AI could help. If the project makes sense, we’ll outline what we can build, how long it would take, and what it would cost.",
  },
];

const evidence = [
  {
    title: "Small businesses get better results by starting with one useful task.",
    description:
      "The U.S. Small Business Administration recommends beginning with a small, low-risk AI use case and keeping human review in the process.",
    href: "https://www.sba.gov/business-guide/manage-your-business/ai-small-business",
    source: "U.S. Small Business Administration",
  },
  {
    title: "AI adoption is growing, but it is not universal.",
    description:
      "U.S. Census Bureau data published in 2026 puts business AI use near one in five firms, which is why our work starts with the workflow rather than assuming every tool is a fit.",
    href: "https://www.census.gov/library/stories/2026/05/ai-use-businesses.html",
    source: "U.S. Census Bureau",
  },
  {
    title: "Your team should stay in control.",
    description:
      "The NIST AI Risk Management Framework emphasizes checking how AI performs and managing its risks. We help your team review the work, approve important steps, and pause the tools when needed.",
    href: "https://airc.nist.gov/airmf-resources/airmf/",
    source: "National Institute of Standards and Technology",
  },
];

const faqs = [
  {
    question: "Do you provide AI consulting in the Greater Portland area?",
    answer:
      "Yes. Pacific AI Tech serves the Greater Portland metro, including Portland, Vancouver, Beaverton, Hillsboro, Tigard, Lake Oswego, West Linn, Gresham, Oregon City, Tualatin, Milwaukie, Happy Valley, Camas, Battle Ground, and Ridgefield, plus Multnomah, Washington, Clackamas, and Clark counties.",
  },
  {
    question: "Can you set up the tools for us?",
    answer:
      "Yes. We help you choose a task, set up the tools to handle it, and teach your team how to use them. We’re available for follow-up support if you need changes.",
  },
  {
    question: "Can we run AI tools on computers we already own?",
    answer:
      "Yes, when your computers and the task are a good fit. We can set up tools to organize files, summarize documents, or draft replies on an approved business computer. We’ll show your team how to review the work and make changes.",
  },
  {
    question: "Do you offer business AI training in Portland?",
    answer:
      "Yes. Portland-area owners and teams practice on work they already do, such as handling their inbox, updating listings, or preparing invoices and reports.",
  },
  {
    question: "Who is the best fit for this service?",
    answer:
      "We work with small businesses that spend time on repeat tasks like answering customer questions, updating records, or sending follow-ups. That includes real estate agents, restaurants, trades, local shops, and solo owners.",
  },
  {
    question: "What makes Pacific AI Tech different from a general AI consultant?",
    answer:
      "We build tools with Greater Portland small businesses, teach owners how to run them, and stay available for follow-up support.",
  },
  {
    question: "Do you provide consumer computer repair or general tech support?",
    answer:
      "No. Pacific AI Tech works exclusively with businesses on AI consulting, workflow implementation, and team training. We do not provide consumer computer repair, account recovery, device troubleshooting, or general-purpose technical support.",
  },
  {
    question: "Do you work with non-technical owners?",
    answer:
      "Yes. We handle the setup and show you how to use the tools in your day-to-day work. No programming experience is needed.",
  },
  {
    question: "What if my business is in Eugene, Salem, Bend, Olympia, or Spokane?",
    answer:
      "That work is covered on the Oregon and Washington AI consulting page. Those engagements are usually virtual. This page is for Greater Portland businesses.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": businessId,
      name: "Pacific AI Tech",
      legalName: "Pacific AI Tech LLC",
      url: `${siteUrl}/`,
      telephone: businessPhone,
      email: contactEmail,
      address: {
        "@type": "PostalAddress",
        streetAddress: "1825 SW Broadway",
        addressLocality: "Portland",
        addressRegion: "OR",
        postalCode: "97201",
        addressCountry: "US",
      },
      areaServed: greaterPortlandSchemaAreas,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales and customer service",
        telephone: businessPhone,
        email: contactEmail,
        areaServed: "US",
        availableLanguage: "English",
      },
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/portland-ai-consultant#webpage`,
      url: `${siteUrl}/portland-ai-consultant`,
      name: "Portland AI Consultant for Small Businesses",
      description: metadata.description,
      isPartOf: { "@id": websiteId },
      about: {
        "@id": `${siteUrl}/portland-ai-consultant#service`,
      },
      breadcrumb: {
        "@id": `${siteUrl}/portland-ai-consultant#breadcrumb`,
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${siteUrl}/pacific-ai-tech/img/bridge.jpeg`,
      },
      dateModified: "2026-12-02",
      inLanguage: "en-US",
      citation: evidence.map((item) => item.href),
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/portland-ai-consultant#service`,
      name: "Greater Portland Business AI Consulting and Workflow Implementation",
      url: `${siteUrl}/portland-ai-consultant`,
      description: serviceDescription,
      image: `${siteUrl}/pacific-ai-tech/img/bridge.jpeg`,
      provider: { "@id": businessId },
      areaServed: greaterPortlandSchemaAreas,
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Small businesses and local operators",
      },
      serviceType: [
        "Business AI consulting",
        "AI workflow implementation",
        "Business AI training",
        "AI automation consulting",
        "AI agent training",
        "Small business automation",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Pacific AI Tech AI consulting services",
        itemListElement: [
          {
            "@type": "Offer",
            name: "AI consulting engagement (custom scope)",
            availability: "https://schema.org/InStock",
            url: bookingPageUrl,
          },
          {
            "@type": "Offer",
            name: "AI solutions deployment (custom scope)",
            availability: "https://schema.org/InStock",
            url: bookingPageUrl,
          },
          {
            "@type": "Offer",
            name: "Business AI workflow coaching and team training",
            availability: "https://schema.org/InStock",
            url: bookingPageUrl,
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/portland-ai-consultant#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/portland-ai-consultant#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Portland AI Consultant",
          item: `${siteUrl}/portland-ai-consultant`,
        },
      ],
    },
  ],
};

export default function PortlandAiConsultantPage() {
  const leadFormEnabled = Boolean(
    process.env.RESEND_API_KEY && process.env.LEAD_FROM_EMAIL
  );
  const assessmentEmbedUrl = new URL(schedulerEmbedUrl);
  if (schedulerProvider === "calendly") {
    assessmentEmbedUrl.searchParams.set("hide_event_type_details", "1");
  }

  return (
    <main className="pat-site">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader bookingUrl={assessmentLink} />

      <section className="pat-subpage-hero pat-local-hero" aria-labelledby="local-title">
        <div className="pat-wrap">
          <div className="pat-subpage-hero-grid">
            <div>
              <span className="pat-eyebrow">
                Greater Portland · Small businesses
              </span>
              <h1 id="local-title">
                Portland AI consultant for small businesses.
              </h1>
            </div>
            <div>
              <p className="pat-assessment-offer">Free 30-min assessment</p>
              <p className="pat-lede">
                Find out how AI could help your team answer customers faster,
                follow up on missed calls, or spend less time on paperwork.
                We help small businesses across Greater Portland, including
                Vancouver, Beaverton, Hillsboro, and Lake Oswego.
              </p>
              <div className="pat-local-actions">
                <Button
                  render={<a href={assessmentLink} />}
                  nativeButton={false}
                  className="pat-btn pat-btn-primary"
                >
                  <CalendarDays data-icon="inline-start" />
                  Choose a time
                </Button>
                <Button
                  render={<a href={businessPhoneHref} />}
                  nativeButton={false}
                  variant="outline"
                  className="pat-btn"
                >
                  <Phone data-icon="inline-start" />
                  Call {businessPhoneDisplay}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id={portlandAssessmentId}
        className="pat-local-assessment pat-local-section pat-local-section-alt"
        aria-labelledby="assessment-title"
      >
        <div className="pat-wrap">
          <div className="pat-booking-calendar">
            <div className="pat-booking-calendar-head">
              <h2 id="assessment-title">Book your free assessment</h2>
            </div>
            <BookingScheduler
              embedUrl={assessmentEmbedUrl.href}
              provider={schedulerProvider}
              schedulerUrl={schedulerUrl}
            />
          </div>
        </div>
      </section>

      <section
        className="pat-local-section pat-local-section-alt"
        aria-labelledby="proof-title"
      >
        <div className="pat-wrap">
          <div className="pat-section-head">
            <div>
              <span className="pat-eyebrow">Real work, visible proof</span>
            </div>
            <h2 id="proof-title">
              How local businesses save time with AI.
            </h2>
          </div>
          <div className="pat-who-grid pat-local-service-grid">
            {featuredProof.map((item) => (
              <Card className="pat-who-card" key={item.href}>
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{item.description}</CardDescription>
                  <Link className="pat-source-link" href={item.href}>
                    {item.label}
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </CardContent>
              </Card>
            ))}
            <Card className="pat-who-card">
              <CardHeader>
                <CardTitle>Work directly with the founder</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Aark Kodur brings software engineering experience from
                  Amazon to building tools for Pacific Northwest businesses.
                </CardDescription>
                <Link className="pat-source-link" href="/about#founders">
                  Meet Aark
                  <ArrowRight aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="pat-local-section" aria-labelledby="services-title">
        <div className="pat-wrap">
          <div className="pat-section-head">
            <div>
              <span className="pat-eyebrow">Services</span>
            </div>
            <h2 id="services-title">
              What we can help your team do.
            </h2>
          </div>
          <div className="pat-who-grid pat-local-service-grid">
            {services.map((service) => (
              <Card className="pat-who-card" key={service.title}>
                <CardHeader>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="pat-local-section pat-local-section-alt" aria-labelledby="requests-title">
        <div className="pat-wrap">
          <div className="pat-section-head">
            <div>
              <span className="pat-eyebrow">What owners bring to the call</span>
            </div>
            <h2 id="requests-title">
              What would you like to make easier?
            </h2>
          </div>
          <div className="pat-local-request-list">
            {requestPatterns.map((request) => (
              <p key={request}>{request}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="pat-local-section" aria-labelledby="difference-title">
        <div className="pat-wrap">
          <div className="pat-section-head">
            <div>
              <span className="pat-eyebrow">How to choose an AI consultant</span>
            </div>
            <h2 id="difference-title">
              For Portland owners, the right AI consultant should leave working
              systems behind.
            </h2>
          </div>
          <div className="pat-who-grid pat-local-service-grid">
            {differentiators.map((item) => (
              <Card className="pat-who-card" key={item.title}>
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{item.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="pat-local-section" aria-labelledby="area-title">
        <div className="pat-wrap">
          <div className="pat-local-area">
            <div>
              <span className="pat-eyebrow">Service area</span>
              <h2 id="area-title">
                Business AI consulting and team training across Greater Portland.
              </h2>
              <p>
                We offer on-site setup across Multnomah, Washington, Clackamas,
                and Clark counties when practical, plus remote sessions over
                screen share.
              </p>
              <Link className="pat-source-link" href={regionalConsultingPath}>
                Looking for Eugene, Salem, Bend, Olympia, or Spokane?
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="pat-cities" aria-label="AI consulting service area cities">
              {greaterPortlandServiceAreas.map((area, index) => (
                <Badge
                  key={`${area.city}-${area.region}`}
                  variant={index < 4 ? "default" : "outline"}
                  className="pat-city"
                >
                  {index < 4 ? <MapPin aria-hidden="true" /> : null}
                  {area.displayName}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pat-local-section pat-local-section-alt" aria-labelledby="evidence-title">
        <div className="pat-wrap">
          <div className="pat-section-head">
            <div>
              <span className="pat-eyebrow">How we make AI practical</span>
            </div>
            <h2 id="evidence-title">
              Start small, keep a person in control, and measure what changes.
            </h2>
          </div>
          <div className="pat-who-grid pat-local-service-grid">
            {evidence.map((item) => (
              <Card className="pat-who-card" key={item.href}>
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{item.description}</CardDescription>
                  <a
                    className="pat-source-link"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source: {item.source}
                    <ArrowRight aria-hidden="true" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="pat-local-section" aria-labelledby="consultation-title">
        <div className="pat-wrap">
          <div className="pat-section-head">
            <h2 id="consultation-title">
              What to expect from your assessment.
            </h2>
          </div>
          <div className="pat-who-grid pat-local-service-grid">
            {introCallSteps.map((step) => (
              <Card className="pat-who-card" key={step.title}>
                <CardHeader>
                  <CardTitle>{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{step.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {leadFormEnabled ? (
        <section
          className="pat-local-section pat-local-section-alt"
          aria-label="Request a business AI consultation"
        >
          <div className="pat-wrap">
            <ConsultationForm location="portland-landing-page" />
          </div>
        </section>
      ) : null}

      <section className="pat-local-section" aria-labelledby="faq-title">
        <div className="pat-wrap">
          <div className="pat-section-head">
            <div>
              <span className="pat-eyebrow">FAQ</span>
            </div>
            <h2 id="faq-title">Questions about Portland AI consulting.</h2>
          </div>
          <div className="pat-local-faq">
            {faqs.map((faq) => (
              <section key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </section>
            ))}
          </div>
          <div className="pat-case-submit">
            <div>
              <h2>Start with one task you’d like to make easier.</h2>
              <p>
                Tell us what your team does today and which steps you want to
                keep in your hands. You can also call{" "}
                <a href={businessPhoneHref}>{businessPhoneDisplay}</a> or email{" "}
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
              </p>
            </div>
            <Button
              render={<a href={assessmentLink} />}
              nativeButton={false}
              className="pat-btn pat-btn-primary"
            >
              Book a free assessment
              <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
