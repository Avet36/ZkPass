import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateMockZKProof = async (schemaTitle: string, platform: string): Promise<string> => {
  try {
    const client = getClient();
    
    const prompt = `
      Act as a Zero-Knowledge Proof protocol generator.
      Generate a realistic-looking (but fake) cryptographic proof summary for the following verification scenario:
      Platform: ${platform}
      Schema: ${schemaTitle}
      
      Output should be a JSON object with this structure (return ONLY JSON):
      {
        "proof_hash": "0x...",
        "public_inputs": ["..."],
        "verification_key": "vk_...",
        "protocol": "Groth16",
        "timestamp": "${new Date().toISOString()}"
      }
      Keep the hash and keys truncated but realistic looking.
    `;

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return response.text || "{}";
  } catch (error) {
    console.error("Gemini ZK Proof Gen Error:", error);
    // Fallback mock if API fails or is not present
    return JSON.stringify({
      proof_hash: "0x" + Math.random().toString(16).substr(2, 40),
      public_inputs: ["hash(user_id)", "merkle_root"],
      protocol: "Simulated-Groth16",
      timestamp: new Date().toISOString()
    }, null, 2);
  }
};