import { CampaignInput, CampaignOutput } from "@/types/campaign";

export const toMarkdown = (input: CampaignInput, output: CampaignOutput) => `# GrowthForge CN 活动导出\n\n## Campaign Brief\n- 类型: ${input.campaignType}\n- 产品: ${input.productName}\n- 客群: ${input.targetAudience}\n- 平台: ${input.platforms.join(", ")}\n- 语气: ${input.tone}\n\n## Strategy Summary\n${output.strategy_summary}\n\n## Content Outputs\n\n\
\
\
${JSON.stringify(output.content_outputs, null, 2)}\n\n## Platform Adaptations\n${Object.entries(output.platform_adaptations).map(([k,v])=>`- ${k}: ${v}`).join("\n")}\n\n## Risks & Compliance\n${output.risks_or_compliance_notes.map((x)=>`- ${x}`).join("\n")}\n\n## Next Steps\n${output.next_steps.map((x)=>`- ${x}`).join("\n")}\n`;
