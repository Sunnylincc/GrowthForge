"use client";
import { CampaignInput, CampaignOutput } from "@/types/campaign";
import CopyButton from "./CopyButton";
import ExportButtons from "./ExportButtons";

const tabs=["总览","短视频","社交内容","SEO/GEO","外联","导出"] as const;
export default function OutputTabs({input,output}:{input:CampaignInput;output:CampaignOutput|null}){
 const [tab,setTab]=require("react").useState<(typeof tabs)[number]>("总览");
 if(!output) return <div className="rounded-xl border bg-white p-6 text-slate-500">生成结果将显示在这里。</div>;
 const c=output.content_outputs as any;
 const section = tab==="总览"? output.strategy_summary : tab==="短视频"? c.short_video_factory : tab==="社交内容"? c.social_pack : tab==="SEO/GEO"? c.seo_geo : tab==="外联"? c.outreach : { export:"使用下方按钮导出"};
 const text= typeof section==="string"? section : JSON.stringify(section,null,2);
 return <div className="rounded-xl border bg-white p-4"><div className="flex gap-2 mb-3 flex-wrap">{tabs.map(t=><button key={t} onClick={()=>setTab(t)} className={`px-3 py-1 rounded ${tab===t?"bg-black text-white":"bg-slate-100"}`}>{t}</button>)}</div><div className="flex justify-end mb-2"><CopyButton text={text}/></div><pre className="text-xs bg-slate-50 p-3 rounded overflow-auto">{text}</pre><div className="mt-4"><ExportButtons input={input} output={output}/></div></div>
}
