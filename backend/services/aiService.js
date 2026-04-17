const axios = require('axios');
const config = require('../config/config');

const generatePrompt = (medicineName) => {
  return `你是一位专业的药师，请根据药品名称"${medicineName}"提供以下信息，请以JSON格式返回：
{
  "name": "药品完整名称",
  "purpose": "药品用途（治疗什么疾病）",
  "dosage": "服用方法（剂量、时间、方式）",
  "sideEffects": "常见副作用",
  "搭配建议": "减少副作用的搭配建议",
  "contraindications": "使用禁忌（哪些人群不宜使用、与其他药物的相互作用）"
}

请确保返回的信息准确、专业、易于理解。注意：只返回JSON对象，不要包含其他文字。`;
};

const analyzeMedicine = async (medicineName) => {
  try {
    const response = await axios.post(
      `${config.aiApiUrl}/chat/completions`,
      {
        model: config.aiModel,
        messages: [
          {
            role: 'user',
            content: generatePrompt(medicineName),
          },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.aiApiKey}`,
        },
        timeout: config.requestTimeout,
      }
    );

    const content = response.data.choices[0].message.content.trim();
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    
    if (jsonMatch) {
      const medicineInfo = JSON.parse(jsonMatch[0]);
      return medicineInfo;
    } else {
      throw new Error('AI响应格式不正确');
    }
  } catch (error) {
    console.error('AI API调用失败:', error.message);
    throw new Error('药品分析失败，请稍后重试');
  }
};

module.exports = { analyzeMedicine };
