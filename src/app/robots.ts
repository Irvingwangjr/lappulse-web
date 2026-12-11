import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "anthropic-ai",
          "Googlebot",
          "Google-Extended",
          "Applebot",
        ],
        allow: "/",
      },
    ],
    sitemap: "https://lappulse-web.vercel.app/sitemap.xml",
    host: "https://lappulse-web.vercel.app",
  };
}
