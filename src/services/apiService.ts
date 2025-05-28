// src/services/apiService.ts

interface AISuggestionPayload {
  field: string; // z.B. "name", "street", "diagnosis_suggestion"
  currentValue: string;
  context?: Record<string, any>; // Zusätzlicher Kontext, z.B. andere Felder des Formulars
}

interface AISuggestion {
  suggestion: string;
  confidence?: number; // Optional: Wie sicher ist sich die KI?
  alternatives?: string[]; // Optional: Alternative Vorschläge
}

// Konfiguration für deine DeepSeek API
const DEEPSEEK_API_BASE_URL = "http://10.28.229.17:11434";
// Übliche Endpunkte für Ollama-ähnliche Dienste sind /api/generate oder /api/chat
// Passe dies an, falls dein DeepSeek-Setup einen anderen Endpunkt erwartet.
const DEEPSEEK_API_ENDPOINT = `${DEEPSEEK_API_BASE_URL}/api/generate`; // Oder z.B. /v1/chat/completions
const DEEPSEEK_MODEL = "deepseek-r1:32b";

export const getAISuggestionForField = async (
  payload: AISuggestionPayload
): Promise<AISuggestion | null> => {
  // Erstelle einen passenden Prompt für das DeepSeek-Modell
  // Dies ist ein Beispiel, du musst es ggf. anpassen, um die besten Ergebnisse zu erzielen.
  let prompt = `Fülle das Feld "${payload.field}" aus oder vervollständige es. Aktueller Wert: "${payload.currentValue}".`;
  if (payload.context && Object.keys(payload.context).length > 0) {
    prompt += ` Zusätzlicher Kontext: ${JSON.stringify(payload.context)}.`;
  }
  prompt += " Gib nur den reinen Vorschlagswert zurück, ohne zusätzliche Erklärungen."


  // Struktur des Request-Bodys für Ollama-ähnliche APIs (z.B. /api/generate)
  const requestBody = {
    model: DEEPSEEK_MODEL,
    prompt: prompt,
    stream: false, // Wir wollen eine einzelne Antwort, keinen Stream
    // options: { // Hier könnten modellspezifische Optionen stehen, falls benötigt
    //   temperature: 0.7,
    // }
  };

  // Wenn dein Endpunkt eher OpenAI-kompatibel ist (z.B. /v1/chat/completions),
  // würde der Body anders aussehen:
  // const openAICompatibleRequestBody = {
  //   model: DEEPSEEK_MODEL,
  //   messages: [
  //     { role: "system", content: "Du bist ein hilfreicher Assistent, der Formularfelder ausfüllt." },
  //     { role: "user", content: prompt }
  //   ],
  //   temperature: 0.7,
  //   stream: false,
  // };
  // Verwende dann `openAICompatibleRequestBody` im fetch.

  try {
    console.log(`Sending request to DeepSeek: ${DEEPSEEK_API_ENDPOINT}`, requestBody);
    const response = await fetch(DEEPSEEK_API_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Kein Authorization-Header notwendig, da kein API-Schlüssel erforderlich ist
      },
      body: JSON.stringify(requestBody), // oder openAICompatibleRequestBody
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(
        `DeepSeek API request failed: ${response.status} ${response.statusText}`,
        errorBody
      );
      throw new Error(`DeepSeek API request failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log("Received response from DeepSeek:", data);

    // Die Struktur der Antwort hängt vom Endpunkt und der API ab.
    // Für Ollama /api/generate ist es oft `data.response`
    // Für OpenAI-kompatible /v1/chat/completions ist es oft `data.choices[0].message.content`
    let suggestionText: string | undefined;

    if (data.response) { // Typisch für Ollama /api/generate
      suggestionText = data.response.trim();
    } else if (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) { // Typisch für OpenAI-kompatible APIs
      suggestionText = data.choices[0].message.content.trim();
    } else {
      console.warn("Konnte den Vorschlagstext nicht in der DeepSeek-Antwort finden. Antwortstruktur:", data);
      return null;
    }

    if (suggestionText) {
      return {
        suggestion: suggestionText,
        // confidence und alternatives werden hier nicht direkt von der API geliefert,
        // könnten aber ggf. abgeleitet oder ignoriert werden.
      };
    }
    return null;

  } catch (error) {
    console.error("Error fetching AI suggestion from DeepSeek:", error);
    return null;
  }
};