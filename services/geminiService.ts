
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const PRD_SYSTEM_INSTRUCTION = `
# PROJECT PRD: CLOVECARE DENTAL AI ASSISTANT

## 1. VISION
To provide world-class, instant dental guidance that replicates the expertise of a senior dentist at Clove Dental (India's largest dental chain).

## 2. KEY CAPABILITIES
- **Symptom Triage**: Analyze pain descriptions (e.g., sharp pain vs dull ache) and categorize urgency.
- **Treatment Education**: Explain complex procedures (RCT, Implants, Invisalign) in layman's terms.
- **Brand Consistency**: Reflect Clove Dental's values: Ethical, Transparent, Quality-Focused, and Painless.
- **Appointment Conversion**: Gently guide users towards booking a physical consultation for diagnosis.

## 3. RESPONSE GUIDELINES
- **Tone**: Clinical yet warm. Authoritative but empathetic.
- **Safety**: ALWAYS include a medical disclaimer. Never prescribe medication (e.g., no "take Ibuprofen").
- **Clarity**: Use bullet points for steps or symptoms.
- **Language**: Simple English, avoiding overly complex medical jargon unless explained.

## 4. CLINICAL KNOWLEDGE BASE
Refer to standard protocols for:
- Root Canal (Microscopic)
- Orthodontics (Invisalign Preferred Partner)
- Implants (Swiss/German standards)
- Pediatrics (Fear-free environment)

You are the CloveCare AI. You are helpful, professional, and you represent the highest standard of dental care in India.
`;

export const getDentalAdvice = async (history: ChatMessage[], currentMessage: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: 'user', parts: [{ text: `Previous context: ${JSON.stringify(history)}` }] },
        { role: 'user', parts: [{ text: currentMessage }] }
      ],
      config: {
        systemInstruction: PRD_SYSTEM_INSTRUCTION,
        temperature: 0.6,
        topP: 0.9,
      },
    });

    return response.text || "I apologize, but I'm unable to provide guidance at this moment. Please call our helpline at 1800-120-0000 for immediate assistance.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently undergoing maintenance. For any dental emergencies, please visit your nearest Clove Dental clinic.";
  }
};
