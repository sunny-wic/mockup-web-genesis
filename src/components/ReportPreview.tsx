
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
    
    // Create a temporary clone for PDF generation with proper styling
    const originalElement = reportRef.current;
    const clonedElement = originalElement.cloneNode(true) as HTMLElement;
    
    // Apply styles to ensure text wrapping in PDF
    clonedElement.style.width = '210mm'; // A4 width
    clonedElement.style.maxWidth = '210mm';
    clonedElement.style.padding = '20mm';
    clonedElement.style.backgroundColor = 'white';
    clonedElement.style.position = 'absolute';
    clonedElement.style.left = '-9999px';
    clonedElement.style.top = '0';
    
    // Style all text areas and paragraphs for proper wrapping
    const textElements = clonedElement.querySelectorAll('textarea, p');
    textElements.forEach((element) => {
      const htmlElement = element as HTMLElement;
      htmlElement.style.wordWrap = 'break-word';
      htmlElement.style.whiteSpace = 'pre-wrap';
      htmlElement.style.width = '100%';
      htmlElement.style.maxWidth = '100%';
      
      // Replace textareas with divs containing the text for PDF
      if (element.tagName === 'TEXTAREA') {
        const textarea = element as HTMLTextAreaElement;
        const div = document.createElement('div');
        div.textContent = textarea.value;
        div.style.cssText = textarea.style.cssText;
        div.style.minHeight = '60px';
        div.style.wordWrap = 'break-word';
        div.style.whiteSpace = 'pre-wrap';
        div.style.padding = '8px';
        div.style.backgroundColor = '#f9fafb';
        div.style.borderRadius = '6px';
        textarea.parentNode?.replaceChild(div, textarea);
      }
    });
    
    // Append to body temporarily
    document.body.appendChild(clonedElement);
    
    try {
      const canvas = await html2canvas(clonedElement, {
        scale: 2, // Higher resolution
        useCORS: true,
        allowTaint: true,
        width: clonedElement.scrollWidth,
        height: clonedElement.scrollHeight,
        scrollX: 0,
        scrollY: 0,
      });
      
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "p",
        unit: "mm",
        format: "a4"
      });
      
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pageWidth;
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      // If content is taller than one page, split it
      if (pdfHeight > pageHeight) {
        let position = 0;
        while (position < pdfHeight) {
          if (position > 0) {
            pdf.addPage();
          }
          
          pdf.addImage(
            imgData,
            "PNG",
            0,
            -position,
            pdfWidth,
            pdfHeight
          );
          
          position += pageHeight;
        }
      } else {
        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      }
      
      pdf.save("Arztbericht.pdf");
    } finally {
      // Clean up
      document.body.removeChild(clonedElement);
    }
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
  );
};
