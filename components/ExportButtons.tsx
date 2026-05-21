"use client";
import { CampaignInput, CampaignOutput } from "@/types/campaign";
import { toMarkdown } from "@/lib/export/markdown";
import { toJsonExport } from "@/lib/export/json";

function download(name: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url);
}

export default function ExportButtons({ input, output }: { input: CampaignInput; output: CampaignOutput }) {
  return <div className="flex gap-2"><button className="rounded bg-black text-white px-3 py-2" onClick={() => download("campaign.md", toMarkdown(input, output), "text/markdown")}>导出 Markdown</button><button className="rounded bg-slate-700 text-white px-3 py-2" onClick={() => download("campaign.json", toJsonExport(input, output), "application/json")}>导出 JSON</button></div>;
}
