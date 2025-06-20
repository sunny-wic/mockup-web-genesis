import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface MedicalData {
  anamnese: string;
  befund: string;
  diagnose: string;
  weiteresVorgehen: string;
}

interface MedicalFormProps {
  medicalData: MedicalData;
  setMedicalData: (data: MedicalData) => void;
}

export const MedicalForm = ({ medicalData, setMedicalData }: MedicalFormProps) => {
  const updateField = (field: keyof MedicalData, value: string) => {
    setMedicalData({ ...medicalData, [field]: value });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="bg-teal-100 py-3">
          <CardTitle className="text-lg text-center text-teal-800">Anamnese</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <Textarea
            value={medicalData.anamnese}
            onChange={(e) => updateField('anamnese', e.target.value)}
            placeholder="Patientengeschichte und Beschwerden..."
            className="min-h-[120px] resize-none border-gray-300"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="bg-teal-100 py-3">
          <CardTitle className="text-lg text-center text-teal-800">Befund</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <Textarea
            value={medicalData.befund}
            onChange={(e) => updateField('befund', e.target.value)}
            placeholder="Untersuchungsergebnisse..."
            className="min-h-[120px] resize-none border-gray-300"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="bg-teal-100 py-3">
          <CardTitle className="text-lg text-center text-teal-800">Diagnose</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <Textarea
            value={medicalData.diagnose}
            onChange={(e) => updateField('diagnose', e.target.value)}
            placeholder="Medizinische Diagnose..."
            className="min-h-[120px] resize-none border-gray-300"
          />
        </CardContent>
      </Card>
    </div>
  );
};
