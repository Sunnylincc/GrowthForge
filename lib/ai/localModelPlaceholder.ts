import { CampaignInput, CampaignOutput } from "@/types/campaign";

export async function generateWithLocalModelPlaceholder(_input: CampaignInput): Promise<CampaignOutput> {
  throw new Error("Local/native model provider is not implemented in MVP.");
}
