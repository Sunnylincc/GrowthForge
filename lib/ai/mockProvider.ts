import { CampaignInput, CampaignOutput } from "@/types/campaign";

export async function generateWithMock(input: CampaignInput): Promise<CampaignOutput> {
  const platformTag = input.platforms.join(" / ");
  return {
    strategy_summary: `围绕${input.productName}面向${input.targetAudience}，采用${input.tone}风格，优先在${platformTag}发布，先做7天小步快跑测试。`,
    content_outputs: {
      short_video_factory: { titles: ["90%人忽略的增长动作","3步搭建你的内容漏斗","为什么你的内容没有转化","低预算也能做品牌曝光","用AI把素材效率翻倍"], hooks: ["先给你看一个真实案例","如果你也遇到流量瓶颈","今天给你一个可执行模板"], script_30s: "开场痛点-给方法-给行动", script_60s: "问题背景-三步拆解-案例-CTA", storyboard: ["镜头1: 痛点", "镜头2: 方法", "镜头3: 结果"], voiceover: "口播版脚本...", subtitles: "逐句短句字幕...", first_frame_prompt: "现代简洁商务风，中文标题居中", video_generation_prompt: "竖版9:16，快节奏剪辑", platform_desc_hashtags: "#增长工坊 #内容营销 #AI效率" },
      social_pack: { xiaohongshu: "小红书笔记模板...", douyin: "抖音标题与口播...", moments: "朋友圈文案...", group: "微信群推广文案...", bsite_youtube: "B站/YouTube描述...", comment_replies: ["感谢关注，已整理清单", "你的问题很关键，建议先..."] },
      seo_geo: { page_title: `${input.productName}｜增长方案与实操指南`, meta_description: `为${input.targetAudience}提供可落地增长策略。`, headings: { h1: `${input.productName}增长实战`, h2: ["核心痛点", "解决方案", "执行清单"] }, faq: ["多久能看到效果？", "预算不高是否可做？"], ai_summary: "该页面说明目标人群、价值主张、执行步骤与FAQ。", llms_txt: "User-agent: *\nAllow: /", json_ld: "{\"@context\":\"https://schema.org\",\"@type\":\"Service\"}", checklist: ["关键词覆盖", "结构清晰", "加入案例与数据"] },
      outreach: { email_cn: "您好，我们观察到贵司...", email_en: "Hi, I noticed your team is...", wechat_opening: "你好，冒昧打扰...", follow_up: "上次信息补充两点价值...", call_opening: "您好，我用30秒介绍...", value_prop: "更低获客成本与更快内容产能", objection_handling: ["预算有限：先小规模试点", "担心效果：定义可量化KPI"] }
    },
    platform_adaptations: Object.fromEntries(input.platforms.map((p) => [p, `针对${p}使用平台原生话题与表达，避免硬广。`])),
    risks_or_compliance_notes: ["仅生成草稿，需人工审核后发布。", "请遵守平台规则、广告法及本地法律。", "禁止用于垃圾信息群发或自动骚扰。"],
    next_steps: ["选择1个主平台做首轮测试", "发布3条短视频+2条图文", "复盘完播率、互动率、线索转化率"]
  };
}
