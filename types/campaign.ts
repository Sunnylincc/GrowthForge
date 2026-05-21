export type CampaignType = "短视频内容工厂" | "小红书/抖音/视频号内容包" | "SEO/GEO 页面优化" | "商机外联草稿" | "产品推广活动";
export type Platform = "抖音" | "小红书" | "微信视频号" | "B站" | "YouTube Shorts" | "Google" | "百度" | "AI Search";
export type Tone = "专业" | "幽默" | "高端" | "接地气" | "强转化" | "科普";

export interface CampaignInput {
  campaignType: CampaignType;
  productName: string;
  targetAudience: string;
  platforms: Platform[];
  tone: Tone;
  extraRequirements: string;
}

export interface CampaignOutput {
  strategy_summary: string;
  content_outputs: Record<string, unknown>;
  platform_adaptations: Record<string, string>;
  risks_or_compliance_notes: string[];
  next_steps: string[];
}
