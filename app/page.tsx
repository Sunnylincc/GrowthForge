"use client";
import { useState } from "react";
import CampaignForm from "@/components/CampaignForm";
import LandingHero from "@/components/LandingHero";
import OutputTabs from "@/components/OutputTabs";
import { CampaignInput, CampaignOutput } from "@/types/campaign";
import { getProvider } from "@/lib/ai/providers";

const initial: CampaignInput = { campaignType:"短视频内容工厂", productName:"", targetAudience:"", platforms:["抖音","小红书"], tone:"专业", extraRequirements:"" };

export default function Home(){
  const [input,setInput]=useState(initial); const [output,setOutput]=useState<CampaignOutput|null>(null); const [loading,setLoading]=useState(false);
  const onGenerate=async()=>{setLoading(true); try{ const data=await getProvider().generateCampaign(input); setOutput(data);}finally{setLoading(false);} };
  return <main className="max-w-7xl mx-auto p-6"><LandingHero/><div className="grid md:grid-cols-2 gap-4"><CampaignForm value={input} onChange={setInput} onGenerate={onGenerate} loading={loading}/><OutputTabs input={input} output={output}/></div></main>;
}
