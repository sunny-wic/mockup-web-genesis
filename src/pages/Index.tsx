
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PatientForm } from "@/components/PatientForm";
import { MedicalForm } from "@/components/MedicalForm";
import { ReportPreview } from "@/components/ReportPreview";
import { Header } from "@/components/Header";
import { Menu, User, Settings } from "lucide-react";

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
    examinationDate: "10.05.2025",
    appointmentType: "Untersuchung"
  });

  const [medicalData, setMedicalData] = useState<MedicalData>({
    anamnese: "Schmerzen rechtes Knie seit 3 Monaten\nVerschlechterung nach Belastung\nkeine vorherige OP\nsportlich aktiv (Joggen, 5-7x/Woche)",
    befund: "Druckschmerz medialer Gelenkspalt\nBeweglichkeit eingeschränkt (Flexion 90°, Extension 0°)\nMRT: Innenmeniskusriss, Grad II",
    diagnose: "Medialer Innenmeniskusriss rechts\nGonalgie rechts\nZustand nach chronischer Überlastung"
  });

  const handleGenerate = () => {
    setActiveTab("preview");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Menu className="h-4 w-4" />
            </Button>
            <h1 className="text-2xl font-bold text-teal-600">MedReport</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-lg font-medium text-teal-700">Orthopädische Chirurgie Prof. Dr. Wölfl</span>
            <Button variant="ghost" size="sm">
              <User className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="input" className="data-[state=active]:bg-teal-500 data-[state=active]:text-white">
              Dateneingabe
            </TabsTrigger>
            <TabsTrigger value="preview" className="data-[state=active]:bg-teal-500 data-[state=active]:text-white">
              Vorschau
            </TabsTrigger>
            <TabsTrigger value="edit" className="data-[state=active]:bg-teal-500 data-[state=active]:text-white">
              Bearbeiten
            </TabsTrigger>
          </TabsList>

          <TabsContent value="input" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <PatientForm 
                patientData={patientData} 
                setPatientData={setPatientData} 
              />
              <MedicalForm 
                medicalData={medicalData} 
                setMedicalData={setMedicalData} 
              />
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
            />
          </TabsContent>

          <TabsContent value="edit">
            <div className="text-center py-12">
              <p className="text-gray-500">Bearbeitungsmodus wird in zukünftigen Versionen implementiert</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
