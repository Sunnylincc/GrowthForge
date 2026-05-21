import { CampaignInput, CampaignOutput } from "@/types/campaign";
import { buildCampaignPrompt } from "@/lib/prompts/campaignPrompts";

export async function generateWithOpenAICompatible(input: CampaignInput): Promise<CampaignOutput> {
  const apiKey = process.env.OPENAI_API_KEY;
  const baseUrl = process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1";
  const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";
  if (!apiKey) throw new Error("缺少 OPENAI_API_KEY，请切换到 Mock 模式或配置密钥。");
  const resp = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ model, messages: [{ role: "user", content: buildCampaignPrompt(input) }], response_format: { type: "json_object" } }),
  });
  const data = await resp.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content) throw new Error("模型返回为空");
  return JSON.parse(content) as CampaignOutput;
}
