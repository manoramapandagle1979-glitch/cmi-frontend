"use client";

import { Fragment } from "react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { ContentItem, LegacyChart } from "@/lib/api/content";
import { LegacyEnquiryForm } from "@/components/LegacyEnquiryForm";

const shortcode = /(\[(ij_(?:bar_charts|bar_single_charts|pie_charts|dough_charts))[^\]]*?reportid=["']?(\d+)["']?[^\]]*\])/gi;
const wpFormsShortcode = /\[wpforms\b[^\]]*\](?:\s*\[\/wpforms\])?/gi;
const unsupportedSchemaShortcode = /\[embedsocial_schema[^\]]*\]/gi;
const enquiryMarker = "<!--legacy-enquiry-form-->";
const fallbackColors = ["#d99b22", "#235d87", "#62a67d", "#b95c5c", "#6e65a8", "#318f9d"];

function values(raw: string) {
  return raw.split(",").map(value => value.trim().replace(/^['"]|['"]$/g, "")).filter(Boolean);
}

function normalizeLegacyHtml(html: string) {
  return html
    .replace(/\sstyle=(["'])[\s\S]*?\1/gi, "")
    .replace(/<h[2-6][^>]*>\s*(<img\b[^>]*>)\s*<\/h[2-6]>/gi, '<figure class="report-figure">$1</figure>')
    .replace(/<\/ul>\s*<ul[^>]*>/gi, "")
    .replace(/<p[^>]*>\s*(?:&nbsp;|<br\s*\/?>)?\s*<\/p>/gi, "")
    .replace(/<h2([^>]*)>\s*Report overview\s*<\/h2>/i, '<h2$1 id="report-overview">Report overview</h2>')
    .replace(/<h3([^>]*)>\s*(?:<strong>)?Market Highlight(?:<\/strong>)?\s*<\/h3>/i, '<h3$1 id="market-insights">Market highlights</h3>')
    .replace(/<p([^>]*)>\s*(?:<strong>)?Report Scope(?:<\/strong>)?\s*<\/p>/i, '<h3$1 id="report-scope">Report scope</h3>')
    .replace(/<h3([^>]*)>\s*(?:<strong>)?Regional Analysis(?:<\/strong>)?\s*<\/h3>/i, '<h3$1 id="regional-analysis">Regional analysis</h3>')
    .replace(/<h3([^>]*)>\s*(?:<strong>)?Top Players in the Market and Their Offerings(?:<\/strong>)?\s*<\/h3>/i, '<h3$1 id="key-companies">Key companies in the market</h3>')
    .replace(/<p([^>]*)>\s*The\s+(?:<strong>)?Bronze Parts Gravity Die Casting Market(?:<\/strong>)?\s+is segmented as follows:\s*<\/p>/i, '<h3$1 id="market-segmentation">Market segmentation</h3>');
}

function proxiedMediaUrl(url: string) {
  try {
    const parsed = new URL(url);
    return parsed.pathname.startsWith("/media/") ? parsed.pathname : url;
  } catch {
    return url;
  }
}

function ResearchChart({ chart, type }: { chart: LegacyChart; type: string }) {
  const labels = values(chart.labels);
  const amounts = values(chart.values).map(Number);
  const colors = values(chart.colors);
  const data = labels.map((name, index) => ({ name, value: Number.isFinite(amounts[index]) ? amounts[index] : 0 }));

  if (chart.image_url) {
    return (
      <figure className="legacy-chart legacy-chart-image">
        <img src={proxiedMediaUrl(chart.image_url)} alt={chart.alt_text || chart.heading || "Market breakdown chart"} loading="lazy" />
        <figcaption>{chart.heading || "Market breakdown"}</figcaption>
        <p className="legacy-chart-source">Source: Custom Market Insights</p>
      </figure>
    );
  }

  if (type !== "pie" && type !== "doughnut") {
    return null;
  }

  return (
    <figure className="legacy-chart">
      <figcaption>{chart.heading || "Market breakdown"}</figcaption>
      <div className="legacy-chart-canvas" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius="42%" outerRadius="76%" paddingAngle={2} stroke="white" strokeWidth={3}>
              {data.map((entry, index) => <Cell key={entry.name} fill={colors[index] || fallbackColors[index % fallbackColors.length]} />)}
            </Pie>
            <Tooltip formatter={(value) => [String(value), "Value"]} />
            <Legend iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <table className="sr-only">
        <caption>{chart.heading || "Market breakdown"}</caption>
        <thead><tr><th>Segment</th><th>Value</th></tr></thead>
        <tbody>{data.map(row => <tr key={row.name}><td>{row.name}</td><td>{row.value}</td></tr>)}</tbody>
      </table>
      <p className="legacy-chart-source">Source: Custom Market Insights</p>
    </figure>
  );
}

export function LegacyContent({ html, charts = {} }: { html: string; charts?: ContentItem["chart_data"] }) {
  const normalized = normalizeLegacyHtml(
    html
      .replace(unsupportedSchemaShortcode, "")
      .replace(wpFormsShortcode, enquiryMarker),
  );
  const sections = normalized.split(enquiryMarker);
  const typeMap: Record<string, "bar" | "single_bar" | "pie" | "doughnut"> = {
    ij_bar_charts: "bar",
    ij_bar_single_charts: "single_bar",
    ij_pie_charts: "pie",
    ij_dough_charts: "doughnut",
  };
  return (
    <>
      {sections.map((section, sectionIndex) => {
        const parts = section.split(shortcode);
        return (
          <Fragment key={`section-${sectionIndex}`}>
            {parts.map((part, index) => {
              const position = index % 4;
              if (position === 1 || position === 2) return null;
              if (position === 3) {
                const shortcodeName = parts[index - 1]?.toLowerCase();
                const type = typeMap[shortcodeName];
                const chart = type ? charts?.[part]?.[type] : undefined;
                return chart ? <ResearchChart chart={chart} type={type} key={`chart-${part}-${type}-${index}`} /> : null;
              }
              return part ? <div dangerouslySetInnerHTML={{ __html: part }} key={`html-${index}`} /> : null;
            })}
            {sectionIndex < sections.length - 1 && <LegacyEnquiryForm />}
          </Fragment>
        );
      })}
    </>
  );
}
