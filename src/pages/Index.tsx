import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PatientForm } from "@/components/PatientForm";
import { MedicalForm } from "@/components/MedicalForm";
import { ReportPreview } from "@/components/ReportPreview";
import { Header } from "@/components/Header";
import { Menu, User, Settings } from "lucide-react";
import { PatientProfiles } from "@/components/PatientProfiles";
import { Dashboard } from "@/components/Dashboard";

interface PatientData {
  name: string;
  birthDate: string;
  gender: string;
  street: string;
  plz: string;
  city: string;
  insuranceType: string;
  insuranceNumber: string;
  examinationDate: string;
  appointmentType: string;
}

interface MedicalData {
  anamnese: string;
  befund: string;
  diagnose: string;
  weiteresVorgehen: string;
}

const Index = () => {
  const [activeTab, setActiveTab] = useState("input");
  const [patientData, setPatientData] = useState<PatientData>({
    name: "Max Mustermann",
    birthDate: "03.07.1978",
    gender: "männlich",
    street: "Hebstraße 114",
    plz: "80797",
    city: "München",
    insuranceType: "AOK",
    insuranceNumber: "5634523453",
    examinationDate: "10.05.2024",
    appointmentType: "Untersuchung",
  });
  const [medicalData, setMedicalData] = useState<MedicalData>({
    anamnese: "",
    befund: "",
    diagnose: "",
    weiteresVorgehen: "",
  });

  // IMPORTANT: For production, you should load this from an environment variable
  // or a backend proxy, NOT directly hardcode it in client-side code.
  const OPENAI_API_KEY = "your_secret_api_key";

  const handleGenerate = async () => {
    // Combine patientData and medicalData into a single prompt for the AI
    const promptText = `Du bist ein erfahrener medizinischer Dokumentationsassistent.
                        Deine Aufgabe ist es, aus stichpunktartigen Notizen strukturierte, professionelle medizinische Texte zu erstellen – im Stil deutscher Arztberichte.
                        Gib ausschließlich ein valides JSON-Objekt mit den Feldern anamnese, befund, diagnose und weiteresVorgehen zurück.
                        Verwende nur etablierte medizinische Begriffe in deutscher Fachsprache (z.B. „Frozen Shoulder“ → „Adhäsive Kapsulitis (Frozen Shoulder)“)
                        Das Feld 'weiteresVorgehen' soll immer von dir vollständig ergänzt werden
                        Verwende medizinisch präzise, formelle Sprache.
                        Wenn ein Feld leer ist, formuliere es anhand der anderen Daten sinnvoll selbst.

Hier sind Beispiele für Eingaben und Ausgaben:


Beispiel-Eingabe 1:
{
  "anamnese": "schmerz re knie seit wochen, wird schlimmer beim treppen steigen. kein unfall. patella knackt",
  "befund": "druck medial + lateral. kein erguss. gangbild leicht hinkend.",
  "diagnose": "",
}

Beispiel-Ausgabe 1:
{
  "anamnese": "Die Patientin berichtet über seit mehreren Wochen zunehmende Schmerzen im rechten Knie, insbesondere beim Treppensteigen. Es liegt kein Unfallereignis vor. Gelegentliches Klicken im Bereich der Patella wird angegeben.",
  "befund": "Druckschmerz medial und lateral des rechten Kniegelenks. Kein Nachweis eines Ergusses. Gangbild leicht antalgisch verändert.",
  "diagnose": "Verdacht auf retropatelläres Schmerzsyndrom",
  "weiteresVorgehen": "Bildgebung mittels Röntgen zur weiteren Abklärung. Temporäre Sportkarenz empfohlen. Symptomatische Therapie mit Kälteanwendung und entzündungshemmenden Medikamenten."
}

Beispiel-Eingabe 2:
{
  "anamnese": "li schulter tut weh, vor allem wenn über kopf, nachts schlechter, schmerz ausstrahlung in arm?",
  "befund": "painfull arc ja. druck supraspinatus. kraft vermindert bei abduktion",
  "diagnose": ""
}
Beispiel-Ausgabe 2
{
  "anamnese": "Der Patient beschreibt Schmerzen in der linken Schulter, die insbesondere bei Überkopfbewegungen sowie in der Nacht auftreten. Es besteht eine gelegentliche Schmerzausstrahlung in den linken Oberarm.",
  "befund": "Painful Arc-Test positiv. Druckschmerz über der Supraspinatussehne. Abduktionskraft im Seitenvergleich vermindert.",
  "diagnose": "Tendinopathie der Supraspinatussehne links",
  "weiteresVorgehen": "Einleitung einer physiotherapeutischen Behandlung mit Schwerpunkt auf Schulterstabilisierung. Kühlung und schmerzlindernde Medikation empfohlen. Verlaufskontrolle in 2–3 Wochen."
}

Beispiel-Eingabe 3
{
    "anamnese": "Seit ca 1 woche schmerzen linke wade, fühlt sich hart an, kein trauma, keine rötung, manchmal spannungsgefühl, eher abends schlimmer"
    "befund": palpation: muskel hart, kein druckschmerz tief, keine überwärmung, keine sichtbare schwellung, haut normal, keine varikose sichtbar
    "diagnose": vermutl. muskelverhärtung / muskelzerrung?, ausschluss thrombose notwendig
}

Beispiel-Ausgabe 3
{
  "anamnese": "Die Patientin berichtet über seit etwa einer Woche bestehende Schmerzen in der linken Wade mit einem Spannungsgefühl, insbesondere abends. Es besteht kein erinnerliches Trauma, keine Rötung oder Schwellung.",
  "befund": "Bei Palpation zeigt sich eine erhöhte Muskeltonus der linken Wade ohne Druckschmerz in der Tiefe. Keine Überwärmung, Hauterscheinungen oder sichtbare Varikosis.",
  "diagnose": "Muskelverhärtung der linken Wade. Eine tiefe Beinvenenthrombose muss differentialdiagnostisch ausgeschlossen werden.",
  "weiteresVorgehen": "Zur sicheren Abklärung wird eine Duplex-Sonographie der Beinvenen empfohlen. Bis zum Ausschluss einer Thrombose ist körperliche Schonung angezeigt. Bei negativem Befund: lokale Wärme, Dehnübungen und ggf. Physiotherapie. Wiedervorstellung bei Progredienz oder neuen Symptomen."
}


Jetzt folgt die Eingabe:

Eingegebene Anamnese: "${medicalData.anamnese}"
Eingegebener Befund: "${medicalData.befund}"
Eingegebene Diagnose: "${medicalData.diagnose}"

Gewünschtes JSON-Ausgabeformat:
{
  "anamnese": "...",
  "befund": "...",
  "diagnose": "...",
  "weiteresVorgehen": "..."
}`;

    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo", // Or "gpt-4o", "gpt-4-turbo" etc.
          messages: [
            {
              "role": "system",
              "content": "You are a highly skilled medical assistant, generating concise and structured medical reports in German. Your output must be a JSON object containing 'anamnese', 'befund', and 'diagnose' fields. Ensure all output is in German."
            },
            {
              "role": "user",
              "content": promptText
            }
          ],
          response_format: { "type": "json_object" }, // Crucial for strict JSON output
          temperature: 0.0, // Set to 0 for more deterministic and factual responses
          max_tokens: 500
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("OpenAI API Error:", errorData);
        throw new Error(`OpenAI API responded with status ${response.status}: ${errorData.error.message || 'Unknown error'}`);
      }

      const aiResponse = await response.json();
      console.log("Full OpenAI API Response:", aiResponse);

      // Extract the content, which should be a stringified JSON
      const contentString = aiResponse.choices[0]?.message?.content;

      if (contentString) {
        try {
          const aiGeneratedContent = JSON.parse(contentString);

          // Update the state with the AI-generated data
          if (aiGeneratedContent.anamnese && aiGeneratedContent.befund && aiGeneratedContent.diagnose && aiGeneratedContent.weiteresVorgehen) {
            setMedicalData({
              anamnese: aiGeneratedContent.anamnese,
              befund: aiGeneratedContent.befund,
              diagnose: aiGeneratedContent.diagnose,
              weiteresVorgehen: aiGeneratedContent.weiteresVorgehen,
            });
            setActiveTab("preview"); // Switch to preview tab to show the AI-generated data
          } else {
            console.error("AI response did not contain expected 'anamnese', 'befund', or 'diagnose' fields. Raw content:", aiGeneratedContent);
            alert("Fehler: Die KI-Antwort enthielt nicht die erwarteten medizinischen Felder.");
            setActiveTab("input");
          }
        } catch (parseError) {
          console.error("Failed to parse JSON from AI response content string:", parseError);
          alert("Fehler: Die KI-Antwort konnte nicht als JSON verarbeitet werden.");
          setActiveTab("input");
        }
      } else {
        console.error("AI response content was empty or malformed.");
        alert("Fehler: Die KI-Antwort war leer oder fehlerhaft.");
        setActiveTab("input");
      }
    } catch (error) {
      console.error("Error generating report:", error);
      alert(`Fehler beim Generieren des Berichts: ${error.message}`);
      setActiveTab("input");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="container mx-auto px-4 py-8 flex-1">
        <div className="flex justify-end space-x-4 mb-6">
          <Button variant="outline" className="text-gray-700 hover:text-teal-600">
            <Menu className="h-5 w-5 mr-2" />
            Menü
          </Button>
          <Button variant="outline" className="text-gray-700 hover:text-teal-600">
            <User className="h-5 w-5 mr-2" />
            Profil
          </Button>
          <Button variant="outline" className="text-gray-700 hover:text-teal-600">
            <Settings className="h-5 w-5 mr-2" />
            Einstellungen
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-gray-100 rounded-lg p-1 mb-6">
            <TabsTrigger value="input" className="data-[state=active]:bg-teal-500 data-[state=active]:text-white">
              Eingabe
            </TabsTrigger>
            <TabsTrigger value="preview" className="data-[state=active]:bg-teal-500 data-[state=active]:text-white">
              Vorschau
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-teal-500 data-[state=active]:text-white">
              Dashboard
            </TabsTrigger>
          </TabsList>

          <TabsContent value="input" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <PatientForm
                  patientData={patientData}
                  setPatientData={setPatientData}
                />
                <MedicalForm
                  medicalData={medicalData}
                  setMedicalData={setMedicalData}
                />
              </div>
              
              <div className="lg:col-span-1">
                <PatientProfiles />
              </div>
            </div>

            <div className="flex justify-center">
              <Button
                onClick={handleGenerate}
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 text-lg"
                size="lg"
              >
                Generate
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="preview">
            <ReportPreview
              patientData={patientData}
              medicalData={medicalData}
              setMedicalData={setMedicalData}
            />
          </TabsContent>

          <TabsContent value="dashboard">
            <Dashboard />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
