import { SITE } from "@/lib/site";

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/go/", "/mcp$"] },
      // Explicitly welcome AI crawlers/assistants (AEO): the feeds + MCP server
      // are built to be cited.
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "Google-Extended",
          "ClaudeBot",
          "anthropic-ai",
          "PerplexityBot",
          "Applebot-Extended",
          "Bytespider",
          "CCBot",
        ],
        allow: "/",
        disallow: ["/go/", "/mcp$"],
      },
    ],
    sitemap: `${SITE.domain}/sitemap.xml`,
  };
}
