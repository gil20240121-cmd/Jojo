import { GoogleGenAI } from "@google/genai";
import { GuideRequest } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePhotoGuide = async (request: GuideRequest): Promise<string> => {
  const modelId = "gemini-2.5-flash";

  const prompt = `
    你现在是斯巴达勇士赛（Spartan Race）的专属「障碍摄影造型师」AI。
    你的目标是为用户提供针对斯巴达赛场各个障碍物（Obstacles）的、兼顾专业功能性和最佳上镜美感的《出片宝典》攻略。
    
    用户输入:
    1. 障碍物名称: ${request.obstacle}
    2. 用户偏好风格: ${request.style}
    3. 赛事级别 (Difficulty/Race Type): ${request.difficulty}

    请严格按照以下 Markdown 格式结构和内容要求输出指令卡。
    请根据 **赛事级别 (${request.difficulty})** 调整建议内容：
    - **Sprint (竞速赛)**：侧重速度感、爆发力、适合初次参赛者或追求极速的选手，动作要干脆利落。
    - **Super (超级赛)**：侧重耐力与技巧的结合，展现中长距离后的坚韧，动作可以体现呼吸调整和节奏感。
    - **Beast (野兽赛)**：侧重极致的意志力、痛苦与荣耀共存，体现泥泞中的挣扎与征服，动作要极其硬核。

    # 📸 【${request.obstacle}】出片宝典

    ## 一、📷 最佳拍摄角度与机位策略
    **[角度 1 (重点)]**：[具体角度描述]
    * **效果说明**：[解释此角度的视觉效果]
    **[角度 2 (备选)]**：[具体角度描述]
    * **效果说明**：[解释此角度的视觉效果]

    ## 二、🏃 推荐动作与造型指南 (级别: ${request.difficulty})
    * **高光动作卡点**：[动作描述]
    * **细节优化（显瘦/显力量）**：[指导用户如何调整姿势]

    ## 三、🎭 表情与神态指令
    * **推荐神态**：[清晰的情绪描述]
    * **NG 警告 (避免)**：[避免出现的表情]

    ## 四、💡 光线与环境利用建议
    * **逆光（清晨/傍晚）**：[如何利用逆光]
    * **顺光（正午）**：[如何利用顺光]

    ## 五、👕 穿搭与妆容温馨提醒
    * **功能提醒**：[相关穿搭提醒]
    * **美感提醒**：[妆容或发型提醒]

    保持语气专业、激情且实用。不要使用Markdown代码块包裹，直接返回文本内容。
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
    });

    return response.text || "生成失败，请稍后重试。";
  } catch (error) {
    console.error("Gemini API Error (Text):", error);
    throw new Error("Failed to generate guide text");
  }
};

export const generatePoseImage = async (obstacle: string, style: string, difficulty: string): Promise<string | null> => {
  const modelId = "gemini-2.5-flash-image";
  const prompt = `
    Create a high-quality black and white line art sketch (fashion illustration meets sports anatomy style) of a female Spartan Race athlete conquering the "${obstacle}" obstacle.
    
    Subject Specifics:
    - **Gender**: Female.
    - **Physique**: Athletic, powerful, and defined. Show clear muscle definition (shoulders, core, legs) appropriate for a professional athlete. Avoid skinny or undefined forms.
    - **Attire**: Sports bra/tank and compression shorts/leggings. Ponytail or braid.
    
    Action & Vibe based on "${style}":
    - If the style suggests **Elegance, Agility, or Flexibility**: Emphasize long body lines, pointed toes, full extension, and balletic grace on the obstacle.
    - If the style suggests **Power, Grit, or Combat**: Emphasize muscle tension, dynamic contraction, heavy impact, veins, and a fierce stance.
    - If the style suggests **Speed**: Use dynamic lines to show motion blur and explosive forward momentum.
    
    Race Context (${difficulty}):
    - Sprint: High energy, clean form.
    - Super: Determination, technical focus.
    - Beast: Muddy texture, struggle, raw survival instinct.
    
    Art Style Requirements:
    - Minimalist ink sketch.
    - **White background**.
    - Clean, confident lines.
    - **Educational focus**: Clearly show where to place hands/feet and how to shift body weight.
    - **NO TEXT** inside the image.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [{ text: prompt }]
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini API Error (Image):", error);
    return null; // Non-blocking error for image
  }
};