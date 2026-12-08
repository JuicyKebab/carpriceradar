// Human-readable info page about the CarPriceRadar MCP server (the JSON-RPC
// endpoint itself lives at /mcp). Gives directories/AI users a page to link to
// and complements the machine layer (llms.txt).
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://carpriceradar.com";
const REPO = "https://github.com/JuicyKebab/carpriceradar-mcp";
export const revalidate = 86400;

const TOOLS = [
  ["get_airport", "Rental logistics for an airport: surcharges that inflate on-airport rates, peak season, suppliers on site, a money-saving tip and driving distances."],
  ["list_airports", "Every airport CarPriceRadar covers, with IATA code, city, country and the page link."],
];

export async function generateMetadata() {
  return {
    title: "CarPriceRadar MCP server: AI access to car rental airport data",
    description: "Free MCP server (Streamable HTTP) for car rental airport logistics: surcharges, peak season, suppliers and money-saving tips. Tools: get_airport, list_airports.",
    alternates: { canonical: `${SITE}/mcp-server` },
  };
}

export default function McpServerPage() {
  const jsonLd = {
    "@context": "https://schema.org", "@type": "SoftwareApplication",
    name: "CarPriceRadar MCP server", applicationCategory: "DeveloperApplication",
    operatingSystem: "Any (Model Context Protocol / Streamable HTTP)",
    url: `${SITE}/mcp-server`, offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
    description: "MCP server for car rental airport logistics and money-saving tips.",
    creator: { "@type": "Organization", name: "CarPriceRadar", url: SITE },
  };
  return (
    <div className="mcpp">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <style>{`
        .mcpp { max-width: calc(760px + 2 * var(--gutter)); margin-left: max(0px, calc((100% - var(--wrap) - 2 * var(--gutter)) / 2)); margin-right: auto; padding: var(--space-2xl) var(--gutter) var(--space-3xl); color: var(--color-ink); line-height: 1.6; }
        .mcpp h1 { margin: 0 0 var(--space-sm); }
        .mcpp-sub { font-size: var(--text-lg); color: var(--color-ink-2); margin: 0 0 var(--space-xl); }
        .mcpp h2 { font-size: var(--text-xl); margin: var(--space-xl) 0 var(--space-sm); }
        .mcpp-kv { display: grid; grid-template-columns: 140px 1fr; gap: 6px 14px; margin: 0 0 20px; font-size: 0.95rem; }
        .mcpp-kv dt { color: var(--color-muted); }
        .mcpp-kv dd { margin: 0; font-weight: 500; min-width: 0; overflow-wrap: anywhere; }
        .mcpp code, .mcpp pre { font-family: var(--font-outlier); }
        .mcpp pre { background: var(--color-paper-2); border: 1px solid var(--color-rule); border-radius: var(--radius-input); padding: 14px 16px; overflow-x: auto; font-size: 0.88rem; }
        .mcpp-tools { list-style: none; padding: 0; margin: 0; }
        .mcpp-tool { padding: 12px 0; border-bottom: 1px solid var(--color-rule); }
        .mcpp-tool code { background: var(--color-paper-2); padding: 2px 7px; border-radius: 6px; font-size: 0.85rem; font-weight: 500; color: var(--color-accent-deep); }
        .mcpp-tool span { display: block; color: var(--color-ink-2); font-size: 0.9rem; margin-top: 4px; }
        .mcpp-links { display: flex; flex-wrap: wrap; gap: 10px 20px; margin-top: 20px; }
        .mcpp-links a { color: var(--color-accent-deep); font-weight: 500; text-decoration: none; }
        .mcpp-links a:hover { text-decoration: underline; }
      `}</style>

      <h1>CarPriceRadar MCP server</h1>
      <p className="mcpp-sub">Give AI assistants direct access to car rental airport logistics and money-saving tips.</p>

      <h2>What is this?</h2>
      <p>A Model Context Protocol (MCP) server. AI assistants (like Claude and ChatGPT) can query airport rental surcharges, peak seasons, on-site suppliers and tips directly. Free, no account, read-only.</p>

      <h2>Connect</h2>
      <dl className="mcpp-kv">
        <dt>Endpoint</dt><dd><code>{SITE}/mcp</code></dd>
        <dt>Transport</dt><dd>Streamable HTTP</dd>
        <dt>Auth</dt><dd>none (public, read-only)</dd>
      </dl>

      <h2>Install in Claude Code</h2>
      <pre>claude mcp add --transport http carpriceradar {SITE}/mcp</pre>

      <h2>Tools</h2>
      <ul className="mcpp-tools">
        {TOOLS.map(([name, desc]) => (
          <li key={name} className="mcpp-tool"><code>{name}</code><span>{desc}</span></li>
        ))}
      </ul>

      <h2>More</h2>
      <div className="mcpp-links">
        <a href={REPO}>Source &amp; listing (GitHub)</a>
        <a href={`${SITE}/llms.txt`}>Machine-readable (llms.txt)</a>
        <a href={SITE}>Back to CarPriceRadar</a>
      </div>
    </div>
  );
}
