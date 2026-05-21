import { CampaignInput } from "@/types/campaign";
export const buildSeoPrompt = (input: CampaignInput) => `生成SEO/GEO优化JSON，围绕${input.productName}，目标人群${input.targetAudience}`;
