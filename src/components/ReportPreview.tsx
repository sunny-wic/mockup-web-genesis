
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useRef } from "react";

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

interface ReportPreviewProps {
  patientData: PatientData;
  medicalData: MedicalData;
  setMedicalData?: (data: MedicalData) => void;
}

export const ReportPreview = ({ patientData, medicalData, setMedicalData }: ReportPreviewProps) => {
  const reportRef = useRef<HTMLDivElement>(null);

  const handleDownloadPDF = async () => {
    if (!reportRef.current) return;
    const canvas = await html2canvas(reportRef.current);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "p",
      unit: "mm",
      format: "a4"
    });
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    // Bildgröße anpassen, damit es auf die Seite passt
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pageWidth;
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("Bericht.pdf");
  };

  const updateField = (field: keyof MedicalData, value: string) => {
    if (setMedicalData) {
      setMedicalData({ ...medicalData, [field]: value });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-center space-x-4 mb-6">
        <Button onClick={handleDownloadPDF} className="bg-teal-600 text-white hover:bg-teal-700">
          Speichern
        </Button>
      </div>

      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-8 space-y-6" ref={reportRef}>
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
                {setMedicalData ? (
                  <Textarea
                    value={medicalData.anamnese}
                    onChange={(e) => updateField('anamnese', e.target.value)}
                    className="min-h-[80px] border-none bg-transparent p-0 focus-visible:ring-0 resize-none"
                    placeholder="Anamnese eingeben..."
                  />
                ) : (
                  <p className="whitespace-pre-line">{medicalData.anamnese}</p>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2 text-teal-700">Befund</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                {setMedicalData ? (
                  <Textarea
                    value={medicalData.befund}
                    onChange={(e) => updateField('befund', e.target.value)}
                    className="min-h-[80px] border-none bg-transparent p-0 focus-visible:ring-0 resize-none"
                    placeholder="Befund eingeben..."
                  />
                ) : (
                  <p className="whitespace-pre-line">{medicalData.befund}</p>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2 text-teal-700">Diagnose</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                {setMedicalData ? (
                  <Textarea
                    value={medicalData.diagnose}
                    onChange={(e) => updateField('diagnose', e.target.value)}
                    className="min-h-[80px] border-none bg-transparent p-0 focus-visible:ring-0 resize-none"
                    placeholder="Diagnose eingeben..."
                  />
                ) : (
                  <p className="whitespace-pre-line">{medicalData.diagnose}</p>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2 text-teal-700">Weiteres Vorgehen</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                {setMedicalData ? (
                  <Textarea
                    value={medicalData.weiteresVorgehen}
                    onChange={(e) => updateField('weiteresVorgehen', e.target.value)}
                    className="min-h-[80px] border-none bg-transparent p-0 focus-visible:ring-0 resize-none"
                    placeholder="Weiteres Vorgehen eingeben..."
                  />
                ) : (
                  <p className="whitespace-pre-line">{medicalData.weiteresVorgehen}</p>
                )}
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
