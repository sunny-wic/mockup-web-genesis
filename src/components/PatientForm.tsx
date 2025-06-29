
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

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

interface PatientFormProps {
  patientData: PatientData;
  setPatientData: (data: PatientData) => void;
}

export const PatientForm = ({ patientData, setPatientData }: PatientFormProps) => {
  const updateField = (field: keyof PatientData, value: string) => {
    setPatientData({ ...patientData, [field]: value });
  };

  return (
    <Card className="h-fit">
      <CardHeader className="bg-teal-50">
        <div className="flex items-center justify-between">
          <div className="space-y-2 flex-1">
            <div className="flex items-center space-x-4">
              <div>
                <Label htmlFor="patient">Patient:</Label>
                <Select defaultValue={patientData.name}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Max Mustermann">Max Mustermann</SelectItem>
                    <SelectItem value="Anna Schmidt">Anna Schmidt</SelectItem>
                    <SelectItem value="Peter Weber">Peter Weber</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="examinationDate">Ausstellungsdatum:</Label>
                <Input 
                  id="examinationDate"
                  value={patientData.examinationDate}
                  onChange={(e) => updateField('examinationDate', e.target.value)}
                  className="w-32"
                />
              </div>
              
              <div>
                <Label htmlFor="appointmentType">Termin:</Label>
                <Select defaultValue={patientData.appointmentType}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Untersuchung">Untersuchung</SelectItem>
                    <SelectItem value="Nachsorge">Nachsorge</SelectItem>
                    <SelectItem value="Beratung">Beratung</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <Button className="bg-teal-600 hover:bg-teal-700 text-white ml-auto">
              Stammdaten bearbeiten
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="bg-teal-600 text-white p-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div><strong>Geburtsdatum:</strong> {patientData.birthDate}</div>
            <div><strong>Geschlecht:</strong> {patientData.gender}</div>
            <div><strong>Straße / Nr:</strong> {patientData.street}</div>
            <div><strong>PLZ / Ort:</strong> {patientData.plz} {patientData.city}</div>
          </div>
          <div>
            <div><strong>Krankenkasse:</strong> {patientData.insuranceType}</div>
            <div><strong>Versichertennummer:</strong> {patientData.insuranceNumber}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
