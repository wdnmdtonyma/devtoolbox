import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://devtoolbox.dev";
  const tools = [
    "json-formatter",
    "base64",
    "url-encoder",
    "jwt-decoder",
    "hash-generator",
    "uuid-generator",
    "timestamp",
    "color-converter",
    "regex-tester",
    "markdown-preview",
  ];

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...tools.map((tool) => ({
      url: `${baseUrl}/tools/${tool}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
