import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const domain = "https://hafidhdark.xyz";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
      {
        userAgent: [
          "GPTBot",             // OpenAI / ChatGPT Search
          "ChatGPT-User",       // ChatGPT real-time browsing
          "ClaudeBot",          // Anthropic Claude
          "anthropic-ai",       // Anthropic
          "PerplexityBot",      // Perplexity Search
          "Google-Extended",    // Google Gemini & AI Overviews
          "Googlebot",          // Google Search
          "Applebot",           // Apple Safari & Siri
          "Applebot-Extended",  // Apple Intelligence
          "Bingbot",            // Microsoft Bing & Copilot
          "cohere-ai",          // Cohere
          "Meta-ExternalAgent", // Meta AI
        ],
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: `${domain}/sitemap.xml`,
    host: domain,
  };
}
