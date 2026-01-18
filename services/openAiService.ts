import { GoogleGenAI, Type } from "@google/genai";

interface AIFeedbackResponse {
    score: number;
    feedback: string;
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFeedbackForAnswer = async (
    question: string, 
    correctAnswer: string, 
    userAnswer: string
): Promise<{ status: 'success', data: AIFeedbackResponse } | { status: 'error', message: string }> => {
    
    const model = "gemini-2.5-flash";
    
    const systemInstruction = `Você é um professor de Matemática amigável e especialista em avaliar respostas dissertativas de alunos do 5º ano. Sua tarefa é avaliar a resposta de um aluno e atribuir uma nota decimal de 0.0 a 1.0. Responda estritamente no formato JSON, com as chaves "score" (um número de 0.0 a 1.0) e "feedback" (uma string com sua avaliação).`;
    
    const userPrompt = `
        **Pergunta:** "${question}"
        **Resposta Correta Esperada (como referência):** "${correctAnswer}"
        **Resposta do Aluno:** "${userAnswer}"

        **Instruções de Geração:**
        1.  **Atribua uma Nota (score) - SEJA FLEXÍVEL E GENEROSO NA CORREÇÃO:**
            *   **1.0:** Se a resposta do aluno estiver **essencialmente correta**, mesmo que a formulação não seja idêntica à resposta de referência ou contenha pequenos erros de digitação. O importante é que o conceito principal ou o valor numérico correto esteja presente. Ignore formatação (ex: vírgula vs. ponto) e foque no valor.
            *   **0.7 a 0.9:** Se a resposta estiver parcialmente correta, mas faltar um detalhe ou houver um pequeno erro de cálculo que não comprometa a ideia geral.
            *   **0.5 a 0.6:** Se a resposta demonstrar algum entendimento da pergunta, mas estiver incompleta ou com erros significativos.
            *   **0.0 a 0.4:** Se a resposta estiver majoritariamente incorreta ou não tiver relação com a pergunta.
        2.  **Crie o Feedback (feedback - máximo 3 frases):**
            *   Explique a nota atribuída. Se a nota for 1.0, elogie e reforce o conceito. Se for menor que 1.0, explique gentilmente o que faltou ou o que pode ser melhorado para alcançar a nota máxima. Seja sempre positivo.
        3.  **Linguagem:** Use português do Brasil, com um tom positivo, encorajador e muito didático.
    `;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: userPrompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER },
                        feedback: { type: Type.STRING }
                    },
                    required: ["score", "feedback"]
                },
                temperature: 0.3
            }
        });

        const jsonStr = response.text.trim();
        const parsedResult: AIFeedbackResponse = JSON.parse(jsonStr);
        
        return {
            status: 'success',
            data: parsedResult
        };

    } catch (error: any) {
        console.error("Error calling Gemini API:", error);
        return {
            status: 'error',
            message: `Falha de comunicação com a IA: ${error.message}` || 'Não foi possível obter a correção da IA.'
        };
    }
};