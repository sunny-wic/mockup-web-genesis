
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Save } from "lucide-react";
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
    
    const pdf = new jsPDF({
      orientation: "p",
      unit: "mm",
      format: "a4"
    });
    
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 20;
    const contentWidth = pageWidth - (2 * margin);
    const lineHeight = 6;
    let currentY = margin;
    
    // Helper function to add text with automatic page breaks
    const addTextToPDF = (text: string, fontSize: number = 10, isBold: boolean = false, isCenter: boolean = false) => {
      pdf.setFontSize(fontSize);
      pdf.setFont("helvetica", isBold ? "bold" : "normal");
      
      const lines = pdf.splitTextToSize(text, contentWidth);
      const textHeight = lines.length * lineHeight;
      
      // Check if we need a new page
      if (currentY + textHeight > pageHeight - margin) {
        pdf.addPage();
        currentY = margin;
      }
      
      if (isCenter) {
        lines.forEach((line: string) => {
          const textWidth = pdf.getTextWidth(line);
          const xPosition = (pageWidth - textWidth) / 2;
          pdf.text(line, xPosition, currentY);
          currentY += lineHeight;
        });
      } else {
        pdf.text(lines, margin, currentY);
        currentY += textHeight;
      }
    };
    
    // Helper function to add a section with title and content
    const addSection = (title: string, content: string) => {
      if (!content.trim()) return;
      
      const titleHeight = lineHeight;
      const contentLines = pdf.splitTextToSize(content, contentWidth);
      const contentHeight = contentLines.length * lineHeight;
      const totalSectionHeight = titleHeight + contentHeight + 8;
      
      // Check if entire section fits on current page
      if (currentY + totalSectionHeight > pageHeight - margin) {
        pdf.addPage();
        currentY = margin;
      }
      
      // Add title
      pdf.setFontSize(12);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(0, 128, 128);
      pdf.text(title, margin, currentY);
      currentY += titleHeight + 2;
      
      // Add content
      pdf.setFontSize(10);
      pdf.setFont("helvetica", "normal");
      pdf.setTextColor(0, 0, 0);
      pdf.text(contentLines, margin, currentY);
      currentY += contentHeight + 8;
    };
    
    try {
      // Header - centered
      pdf.setFontSize(16);
      pdf.setFont("helvetica", "bold");
      addTextToPDF("Orthopädische Chirurgie - Prof. Dr. Wölfl", 16, true, true);
      
      pdf.setFontSize(12);
      pdf.setFont("helvetica", "normal");
      addTextToPDF("Isartorplatz 4", 12, false, true);
      addTextToPDF("80331 München", 12, false, true);
      
      currentY += 6;
      
      // Report title
      pdf.setFontSize(14);
      pdf.setFont("helvetica", "bold");
      pdf.text("Ärztlicher Bericht", margin, currentY);
      currentY += 10;
      
      pdf.setFontSize(10);
      pdf.setFont("helvetica", "normal");
      pdf.text("Behandelnder Arzt: Prof. Dr. Wölfl", margin, currentY);
      currentY += 6;
      pdf.text("Fachrichtung: Orthopädische Chirurgie", margin, currentY);
      currentY += 12;
      
      // Patient info
      pdf.setFontSize(12);
      pdf.setFont("helvetica", "bold");
      pdf.text("Patient:", margin, currentY);
      currentY += 8;
      
      pdf.setFontSize(10);
      pdf.setFont("helvetica", "normal");
      
      // Left column patient info
      const leftColumnX = margin;
      const rightColumnX = margin + contentWidth / 2;
      let leftY = currentY;
      let rightY = currentY;
      
      pdf.text(`Name: ${patientData.name}`, leftColumnX, leftY);
      leftY += 6;
      pdf.text(`Geburtsdatum: ${patientData.birthDate}`, leftColumnX, leftY);
      leftY += 6;
      pdf.text(`Geschlecht: ${patientData.gender}`, leftColumnX, leftY);
      leftY += 6;
      pdf.text(`Adresse: ${patientData.street}, ${patientData.plz} ${patientData.city}`, leftColumnX, leftY);
      
      // Right column patient info
      pdf.text(`Krankenkasse: ${patientData.insuranceType}`, rightColumnX, rightY);
      rightY += 6;
      pdf.text(`Versichertennummer: ${patientData.insuranceNumber}`, rightColumnX, rightY);
      
      currentY = Math.max(leftY, rightY) + 12;
      
      // Medical sections
      addSection("Anamnese", medicalData.anamnese);
      addSection("Befund", medicalData.befund);
      addSection("Diagnose", medicalData.diagnose);
      addSection("Weiteres Vorgehen", medicalData.weiteresVorgehen);
      
      // Signature section with reduced spacing
      currentY += 2; // Reduced from 6
      if (currentY > pageHeight - margin - 30) {
        pdf.addPage();
        currentY = margin;
      }
      
      pdf.setFontSize(10);
      pdf.setFont("helvetica", "normal");
      pdf.setTextColor(0, 0, 0);
      pdf.text("Mit freundlichen Grüßen", margin, currentY);
      currentY += 12;
      
      pdf.setFont("helvetica", "bold");
      pdf.text("Prof. Dr. Wölfl", margin, currentY);
      currentY += 6;
      
      pdf.setFont("helvetica", "normal");
      pdf.setTextColor(0, 128, 128);
      pdf.text("Facharzt für Orthopädische Chirurgie", margin, currentY);
      
      pdf.save("Arztbericht.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Fehler beim Erstellen der PDF-Datei.");
    }
  };

  const handleSave = () => {
    // Placeholder for save functionality
    console.log("Saving report...", { patientData, medicalData });
    alert("Bericht gespeichert!");
  };

  const updateField = (field: keyof MedicalData, value: string) => {
    if (setMedicalData) {
      setMedicalData({ ...medicalData, [field]: value });
    }
  };

  // Mock patient profiles data
  const patientProfiles = [
    {
      name: "Max Mustermann",
      lastVisit: "10.05.2024",
      diagnosis: "Muskelverhärtung der linken Wade",
      status: "Aktuelle Behandlung"
    },
    {
      name: "Anna Schmidt",
      lastVisit: "08.05.2024",
      diagnosis: "Kniegelenkarthrose",
      status: "Nachsorge"
    },
    {
      name: "Peter Weber",
      lastVisit: "05.05.2024",
      diagnosis: "Schulterimpingement",
      status: "Abgeschlossen"
    }
  ];

  return (
    <div className="flex space-x-6">
      {/* Patient Profiles Sidebar */}
      <div className="w-80 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Patientenprofile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {patientProfiles.map((profile, index) => (
              <div key={index} className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <div className="font-medium text-sm">{profile.name}</div>
                <div className="text-xs text-gray-500">Letzter Besuch: {profile.lastVisit}</div>
                <div className="text-xs text-gray-600 mt-1">{profile.diagnosis}</div>
                <div className={`text-xs mt-1 ${
                  profile.status === 'Aktuelle Behandlung' ? 'text-teal-600' :
                  profile.status === 'Nachsorge' ? 'text-orange-600' : 'text-gray-500'
                }`}>
                  {profile.status}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Main Report Preview */}
      <div className="flex-1 space-y-6">
        <div className="flex justify-center space-x-4 mb-6">
          <Button onClick={handleSave} className="bg-green-600 text-white hover:bg-green-700">
            <Save className="h-4 w-4 mr-2" />
            Speichern
          </Button>
          <Button onClick={handleDownloadPDF} className="bg-teal-600 text-white hover:bg-teal-700">
            Als PDF speichern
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
                      className="min-h-[80px] border-none bg-transparent p-0 focus-visible:ring-0 resize-none w-full"
                      placeholder="Anamnese eingeben..."
                      style={{ wordWrap: 'break-word', whiteSpace: 'pre-wrap' }}
                    />
                  ) : (
                    <p className="whitespace-pre-line break-words">{medicalData.anamnese}</p>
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
                      className="min-h-[80px] border-none bg-transparent p-0 focus-visible:ring-0 resize-none w-full"
                      placeholder="Befund eingeben..."
                      style={{ wordWrap: 'break-word', whiteSpace: 'pre-wrap' }}
                    />
                  ) : (
                    <p className="whitespace-pre-line break-words">{medicalData.befund}</p>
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
                      className="min-h-[80px] border-none bg-transparent p-0 focus-visible:ring-0 resize-none w-full"
                      placeholder="Diagnose eingeben..."
                      style={{ wordWrap: 'break-word', whiteSpace: 'pre-wrap' }}
                    />
                  ) : (
                    <p className="whitespace-pre-line break-words">{medicalData.diagnose}</p>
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
                      className="min-h-[80px] border-none bg-transparent p-0 focus-visible:ring-0 resize-none w-full"
                      placeholder="Weiteres Vorgehen eingeben..."
                      style={{ wordWrap: 'break-word', whiteSpace: 'pre-wrap' }}
                    />
                  ) : (
                    <p className="whitespace-pre-line break-words">{medicalData.weiteresVorgehen}</p>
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
    </div>
  );
};
