import type { Metadata, Viewport } from "next";
import { Montserrat, Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/Navbar";
import { SideRails } from "@/components/SideRails";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { CVProvider } from "@/components/CVProvider";
import { Analytics } from "@vercel/analytics/next";

const montserrat = Montserrat({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://hafidhdark.xyz";
const SITE_DESCRIPTION =
  "Portfolio of Abdul-Muhmeen Adeyeri (dark.), Full-Stack Engineer building Next.js platforms, PostgreSQL APIs & Gemini AI systems. Available for remote roles.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Abdul-Muhmeen Adeyeri",
      alternateName: ["dark", "dark.", "hafidhdark"],
      jobTitle: "Full-Stack Architect & Software Engineer",
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      image: {
        "@type": "ImageObject",
        url: `${SITE_URL}/profile.jpg`,
      },
      email: "mailto:hafidhdark@gmail.com",
      telephone: "+2348127590526",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Abeokuta",
        addressRegion: "Ogun State",
        addressCountry: "NG",
      },
      sameAs: [
        "https://github.com/hafidhdark-cmyk",
        "https://linkedin.com/in/abdulmuhmeen",
        "https://x.com/_your_fav_dev",
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Supabase",
        "Row-Level Security (RLS)",
        "Node.js",
        "Tailwind CSS",
        "Sharp & libvips",
        "Web Audio API",
        "Google Gemini API",
        "Claude API",
        "Model Context Protocol (MCP)",
        "Docker",
        "Google Cloud Run",
      ],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Microsoft Certified: Azure AI Fundamentals (AI-900)",
          credentialCategory: "certification",
          recognizedBy: {
            "@type": "Organization",
            name: "Microsoft",
          },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Frontend Developer Internship Certificate",
          credentialCategory: "certificate",
          recognizedBy: {
            "@type": "Organization",
            name: "Trueminds Innovations Ltd",
          },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "dark. — Abdul-Muhmeen Adeyeri Portfolio",
      description: SITE_DESCRIPTION,
      publisher: {
        "@id": `${SITE_URL}/#person`,
      },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: "Abdul-Muhmeen Adeyeri (dark.) | Full-Stack Engineer",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      mainEntity: {
        "@id": `${SITE_URL}/#person`,
      },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#projects`,
      name: "Engineered Production Projects by dark.",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "SoftwareApplication",
            name: "WestBridge News",
            applicationCategory: "NewsApplication",
            operatingSystem: "Web",
            url: "https://westbridgenews.com",
            description:
              "High-traffic digital news platform serving 1,000+ articles with a sub-80ms Sharp/libvips social-card engine and 98 Lighthouse score.",
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "SoftwareApplication",
            name: "Slotly",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url: "https://8hzktqwt5lgpcu0utli3vx3mx.bolt.host",
            description:
              "Multi-tenant SaaS appointment booking engine with atomic reservation locking and PostgreSQL Row-Level Security (RLS).",
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "SoftwareApplication",
            name: "CodeSense",
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Web",
            url: "https://codesense-chi.vercel.app/",
            description:
              "AI code explainer powered by the Google Gemini API with dual-model fallback recovery and 99 Lighthouse performance.",
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "WebApplication",
            name: "JollofPlus",
            applicationCategory: "ShoppingApplication",
            operatingSystem: "Web",
            url: "https://jollofplus.vercel.app/",
            description:
              "Food commerce web platform with multi-branch routing and automated WhatsApp checkout dispatch.",
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Who is dark (Abdul-Muhmeen Adeyeri)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Abdul-Muhmeen Adeyeri, known professionally as dark., is a Full-Stack Architect and Software Engineer specializing in Next.js, React, TypeScript, PostgreSQL/Supabase RLS, sub-80ms Sharp/libvips media pipelines, and Google Gemini AI integrations.",
          },
        },
        {
          "@type": "Question",
          name: "Is Abdul-Muhmeen Adeyeri available for remote software engineering roles or contracts?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. He is available for full-time remote frontend and full-stack software engineering roles, SaaS MVP sprints, and technical consulting worldwide.",
          },
        },
        {
          "@type": "Question",
          name: "What flagship systems has dark built?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Key production builds include WestBridge News (1,000+ articles, sub-80ms Sharp/libvips social-card engine), Slotly (multi-tenant SaaS booking with PostgreSQL RLS), CodeSense (Gemini AI developer diagnostics with 99 Lighthouse performance), JollofPlus, and Darul-Hifdh.",
          },
        },
        {
          "@type": "Question",
          name: "How can I contact or hire Abdul-Muhmeen Adeyeri?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can reach him via email at hafidhdark@gmail.com, on WhatsApp at +234 812 759 0526, or view his portfolio and downloadable CV at https://hafidhdark.xyz.",
          },
        },
      ],
    },
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#1E242C" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Abdul-Muhmeen Adeyeri (dark.) | Full-Stack Engineer",
    template: "%s | dark. — Abdul-Muhmeen Adeyeri",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Abdul-Muhmeen Adeyeri",
    "dark portfolio",
    "hafidhdark",
    "Full-Stack Engineer Nigeria",
    "Next.js Architect",
    "TypeScript Developer",
    "PostgreSQL Supabase Developer",
    "AI Software Engineer",
    "Remote Full-Stack Developer",
    "CodeSense",
    "WestBridge News",
    "Slotly",
  ],
  authors: [{ name: "Abdul-Muhmeen Adeyeri (dark.)", url: SITE_URL }],
  creator: "Abdul-Muhmeen Adeyeri",
  publisher: "Abdul-Muhmeen Adeyeri",
  category: "technology",
  applicationName: "dark. Portfolio",
  appleWebApp: {
    capable: true,
    title: "dark. | Software Engineer",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: true,
    date: false,
    address: false,
    email: true,
    url: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "dark. — Abdul-Muhmeen Adeyeri",
    title: "Abdul-Muhmeen Adeyeri (dark.) | Full-Stack Engineer",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul-Muhmeen Adeyeri (dark.) | Full-Stack Engineer",
    description: SITE_DESCRIPTION,
    creator: "@_your_fav_dev",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${montserrat.variable} ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased overflow-x-clip max-w-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-canvas text-foreground selection:bg-primary/20 selection:text-primary overflow-x-clip max-w-full">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <CVProvider>
            <ScrollProgress />
            <Navbar />
            <SideRails />
            <main className="flex-1 w-full max-w-full overflow-x-clip">{children}</main>
            <BackToTop />
          </CVProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
