
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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
}

interface ReportPreviewProps {
  patientData: PatientData;
  medicalData: MedicalData;
}

export const ReportPreview = ({ patientData, medicalData }: ReportPreviewProps) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-center space-x-4 mb-6">
        <Button className="bg-teal-100 text-teal-800 hover:bg-teal-200">
          Vorschau
        </Button>
        <Button className="bg-teal-600 text-white hover:bg-teal-700">
          Speichern
        </Button>
        <Button className="bg-teal-600 text-white hover:bg-teal-700">
          Bearbeiten
        </Button>
      </div>

      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-8 space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold">Orthopädische Chirurgie - Prof. Dr. Wölfl</h1>
            <p className="text-lg">Isartorplatz 4</p>
            <p className="text-lg">80331 München</p>
          </div>

          <div className="border-b pb-4">
            <h2 className="text-xl font-semibold mb-2">Ärztlicher Bericht</h2>
            <p><strong>Behandelnder Arzt:</strong> Prof. Dr. Wölfl</p>
            <p><strong>Fachrichtung:</strong> Orthopädische Chirurgie</p>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg mb-2">Patient:</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p><strong>Name:</strong> {patientData.name}</p>
                  <p><strong>Geburtsdatum:</strong> {patientData.birthDate}</p>
                  <p><strong>Geschlecht:</strong> {patientData.gender}</p>
                  <p><strong>Adresse:</strong> {patientData.street}, {patientData.plz} {patientData.city}</p>
                </div>
                <div>
                  <p><strong>Krankenkasse:</strong> {patientData.insuranceType}</p>
                  <p><strong>Versichertennummer:</strong> {patientData.insuranceNumber}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2 text-teal-700">Anamnese</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="whitespace-pre-line">{medicalData.anamnese}</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2 text-teal-700">Befund</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="whitespace-pre-line">{medicalData.befund}</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2 text-teal-700">Diagnose</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="whitespace-pre-line">{medicalData.diagnose}</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2 text-teal-700">Weiteres Vorgehen</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p>Wir empfehlen ein konservatives Vorgehen mit gezielter Physiotherapie zur Stabilisierung und Entlastung des Kniegelenks. Bei ausbleibender Besserung ist die Indikation zur arthroskopischen Versorgung zu prüfen.</p>
              </div>
            </div>
          </div>

          <div className="border-t pt-4 space-y-2">
            <p className="text-sm">Mit freundlichen Grüßen</p>
            <p className="font-semibold">Prof. Dr. Wölfl</p>
            <p className="text-sm text-teal-600 underline">Facharzt für Orthopädische Chirurgie</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
