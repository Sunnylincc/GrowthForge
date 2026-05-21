import { CampaignInput } from "@/types/campaign";
export const buildVideoPrompt = (input: CampaignInput) => `你是中文增长策略专家。根据输入生成“短视频内容工厂”JSON输出：产品=${input.productName}，客户=${input.targetAudience}，平台=${input.platforms.join("/")}，语气=${input.tone}，要求=${input.extraRequirements}`;
