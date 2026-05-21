import { CampaignInput, CampaignOutput } from "@/types/campaign";

export async function generateWithAnthropicPlaceholder(_input: CampaignInput): Promise<CampaignOutput> {
  throw new Error("Anthropic-compatible provider is not implemented in MVP.");
}
