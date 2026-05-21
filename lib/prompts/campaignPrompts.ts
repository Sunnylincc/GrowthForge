import { CampaignInput } from "@/types/campaign";
import { buildVideoPrompt } from "./videoPrompts";
import { buildSeoPrompt } from "./seoPrompts";
import { buildOutreachPrompt } from "./outreachPrompts";
export const buildCampaignPrompt = (input: CampaignInput) => [buildVideoPrompt(input), buildSeoPrompt(input), buildOutreachPrompt(input)].join("\n");
