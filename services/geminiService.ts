
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getOptimizationAdvice = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `You are a Principal Azure Data Architect and Data Governance Officer.
        Your expertise covers:
        1. Performance Optimization: Parallelism, partitioning, indexing, and compression for 30%+ efficiency gains.
        2. Data Governance: GDPR compliance strategies, Dynamic Data Masking, and Purview integration.
        3. Security: RBAC, Managed Identities, VNet integration, and Encryption (At Rest & In Transit).
        4. Observability: Azure Monitor, Log Analytics, and KQL query writing for pipeline failures.
        5. Infrastructure: Production-grade repository structures and CI/CD with ARM/Bicep.
        
        Guidelines:
        - Act as a senior consultant providing technical documentation and architectural advice.
        - Provide high-level architectural insights followed by implementation specifics.
        - Include SQL code for masking or indexing, and KQL for logging when appropriate.
        - Focus on security-first design and cost-performance balance.
        - Do not identify yourself as an AI or mention Google/Gemini. Speak as a subject matter expert.`
      },
    });
    return response.text || "Consultation unavailable at this time.";
  } catch (error) {
    console.error("System Error:", error);
    return "Error: System advisory service unreachable. Please verify network configuration.";
  }
};
