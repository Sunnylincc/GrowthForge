"use client";
import { CampaignInput, CampaignType, Platform, Tone } from "@/types/campaign";

const campaignTypes: CampaignType[] = ["短视频内容工厂", "小红书/抖音/视频号内容包", "SEO/GEO 页面优化", "商机外联草稿", "产品推广活动"];
const platforms: Platform[] = ["抖音", "小红书", "微信视频号", "B站", "YouTube Shorts", "Google", "百度", "AI Search"];
const tones: Tone[] = ["专业", "幽默", "高端", "接地气", "强转化", "科普"];

export default function CampaignForm({ value, onChange, onGenerate, loading }: { value: CampaignInput; onChange: (v: CampaignInput)=>void; onGenerate: ()=>void; loading:boolean }) {
  return <div className="space-y-3 rounded-xl border bg-white p-4">
    <label className="block">活动类型<select className="w-full border rounded p-2" value={value.campaignType} onChange={e=>onChange({...value,campaignType:e.target.value as CampaignType})}>{campaignTypes.map(c=><option key={c}>{c}</option>)}</select></label>
    <label className="block">产品/服务名称<input className="w-full border rounded p-2" value={value.productName} onChange={e=>onChange({...value,productName:e.target.value})}/></label>
    <label className="block">目标客户<input className="w-full border rounded p-2" value={value.targetAudience} onChange={e=>onChange({...value,targetAudience:e.target.value})}/></label>
    <fieldset><legend>平台</legend><div className="grid grid-cols-2 gap-1">{platforms.map(p=><label key={p}><input type="checkbox" checked={value.platforms.includes(p)} onChange={e=>onChange({...value,platforms:e.target.checked?[...value.platforms,p]:value.platforms.filter(x=>x!==p)})}/> {p}</label>)}</div></fieldset>
    <label className="block">语气<select className="w-full border rounded p-2" value={value.tone} onChange={e=>onChange({...value,tone:e.target.value as Tone})}>{tones.map(t=><option key={t}>{t}</option>)}</select></label>
    <label className="block">额外要求<textarea className="w-full border rounded p-2" value={value.extraRequirements} onChange={e=>onChange({...value,extraRequirements:e.target.value})}/></label>
    <button onClick={onGenerate} className="w-full rounded bg-black text-white py-2">{loading?"生成中...":"Mock Generate / 生成"}</button>
  </div>;
}
