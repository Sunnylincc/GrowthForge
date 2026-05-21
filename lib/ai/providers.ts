import { CampaignInput, CampaignOutput } from "@/types/campaign";
import { generateWithMock } from "./mockProvider";
import { generateWithOpenAICompatible } from "./openaiCompatible";

export interface AiProvider { generateCampaign(input: CampaignInput): Promise<CampaignOutput>; }

export const getProvider = (): AiProvider => {
  const provider = process.env.AI_PROVIDER ?? "mock";
  if (provider === "openai-compatible") return { generateCampaign: generateWithOpenAICompatible };
  return { generateCampaign: generateWithMock };
};
