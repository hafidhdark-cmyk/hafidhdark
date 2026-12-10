import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://hafidhdark.xyz";
  const lastModified = "2026-12-10";

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${baseUrl}/opengraph-image`,
        `${baseUrl}/profile.jpg`,
      ],
    },
    {
      url: `${baseUrl}/projects`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        `${baseUrl}/projects/westbridge.jpg`,
        `${baseUrl}/projects/slotly.jpg`,
        `${baseUrl}/projects/codesense.png`,
        `${baseUrl}/projects/jollofplus.jpg`,
      ],
    },
  ];
}
