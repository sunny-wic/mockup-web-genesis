
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PatientProfile {
  name: string;
  lastVisit: string;
  diagnosis: string;
  status: string;
}

const mockPatientProfiles: PatientProfile[] = [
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
  },
  {
    name: "Maria Müller",
    lastVisit: "03.05.2024",
    diagnosis: "Lumbalgie",
    status: "Nachsorge"
  },
  {
    name: "Thomas Fischer",
    lastVisit: "01.05.2024",
    diagnosis: "Tennisellenbogen",
    status: "Abgeschlossen"
  }
];

export const PatientProfiles = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Patientenprofile</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 max-h-96 overflow-y-auto">
        {mockPatientProfiles.map((profile, index) => (
          <div key={index} className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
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
  );
};
