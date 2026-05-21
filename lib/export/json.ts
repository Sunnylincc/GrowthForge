import { CampaignInput, CampaignOutput } from "@/types/campaign";
export const toJsonExport = (input: CampaignInput, output: CampaignOutput) => JSON.stringify({ input, output, exportedAt: new Date().toISOString() }, null, 2);
