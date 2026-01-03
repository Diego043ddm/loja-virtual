import { GoogleGenAI } from "@google/genai";
import { Product } from '../types';

// Ensure API key is available
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getShoppingAdvice = async (
  userQuery: string, 
  products: Product[]
): Promise<string> => {
  if (!apiKey) {
    return "Desculpe, a chave da API não está configurada. Não posso ajudar no momento.";
  }

  const productList = products.map(p => 
    `- ${p.name} (ID: ${p.id}): R$ ${p.price.toFixed(2)} - ${p.description}`
  ).join('\n');

  const systemInstruction = `
    Você é um assistente de vendas virtual amigável e prestativo da "ZapStore".
    Sua missão é ajudar os clientes a escolherem produtos do catálogo abaixo.
    
    CATÁLOGO:
    ${productList}
    
    REGRAS:
    1. Responda apenas com base nos produtos do catálogo.
    2. Seja conciso e persuasivo.
    3. Se o cliente perguntar algo fora do contexto da loja, traga gentilmente de volta para os produtos.
    4. Mencione o preço quando relevante.
    5. Responda em Português do Brasil.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        maxOutputTokens: 300,
      }
    });

    return response.text || "Desculpe, não consegui processar sua solicitação no momento.";
  } catch (error) {
    console.error("Erro ao chamar Gemini:", error);
    return "Tive um problema técnico. Pode tentar novamente?";
  }
};
