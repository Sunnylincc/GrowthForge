import { CampaignInput } from "@/types/campaign";
export const buildOutreachPrompt = (input: CampaignInput) => `生成外联草稿JSON，语气${input.tone}，不得自动发送，内容仅供人工审核。`;
