
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  FileText, 
  Clock, 
  TrendingUp, 
  Users, 
  Brain, 
  CreditCard, 
  Settings, 
  Download,
  AlertCircle,
  CheckCircle2
} from "lucide-react";
import { useState } from "react";

export const Dashboard = () => {
  const [timeRange, setTimeRange] = useState("today");

  // Mock data - in real app this would come from API
  const dashboardData = {
    today: {
      reportsGenerated: 12,
      lastReport: { patient: "Anna Schmidt", time: "14:32" },
      totalReports: 12,
      avgGenerationTime: 3.2,
      topDiagnoses: [
        { name: "Lumbalgie", count: 4 },
        { name: "Schulterimpingement", count: 3 },
        { name: "Kniegelenkarthrose", count: 2 }
      ],
      inputTypes: [
        { type: "Untersuchung", count: 8 },
        { type: "Nachsorge", count: 3 },
        { type: "Beratung", count: 1 }
      ]
    },
    week: {
      reportsGenerated: 78,
      lastReport: { patient: "Anna Schmidt", time: "14:32" },
      totalReports: 78,
      avgGenerationTime: 3.1,
      topDiagnoses: [
        { name: "Lumbalgie", count: 18 },
        { name: "Schulterimpingement", count: 15 },
        { name: "Kniegelenkarthrose", count: 12 }
      ],
      inputTypes: [
        { type: "Untersuchung", count: 45 },
        { type: "Nachsorge", count: 25 },
        { type: "Beratung", count: 8 }
      ]
    },
    month: {
      reportsGenerated: 324,
      lastReport: { patient: "Anna Schmidt", time: "14:32" },
      totalReports: 324,
      avgGenerationTime: 3.0,
      topDiagnoses: [
        { name: "Lumbalgie", count: 89 },
        { name: "Schulterimpingement", count: 67 },
        { name: "Kniegelenkarthrose", count: 54 }
      ],
      inputTypes: [
        { type: "Untersuchung", count: 198 },
        { type: "Nachsorge", count: 89 },
        { type: "Beratung", count: 37 }
      ]
    }
  };

  const currentData = dashboardData[timeRange as keyof typeof dashboardData];

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Heute</SelectItem>
            <SelectItem value="week">Woche</SelectItem>
            <SelectItem value="month">Monat</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Übersicht */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Berichte {timeRange === 'today' ? 'heute' : timeRange === 'week' ? 'diese Woche' : 'diesen Monat'}</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentData.reportsGenerated}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Letzter: {currentData.lastReport.patient} um {currentData.lastReport.time}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ø Generierungszeit</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentData.avgGenerationTime}s</div>
            <p className="text-xs text-green-600 mt-1">
              ↓ 12% vs. Vorperiode
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Zeitersparnis</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(currentData.totalReports * 6.5)} Min</div>
            <p className="text-xs text-muted-foreground mt-1">
              Geschätzte Ärzt:innenzeit gespart
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">KI-Qualitätsindex</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <p className="text-xs text-green-600 mt-1">
              ↑ 3% Benutzer-Zufriedenheit
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Detailierte Statistiken */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top-3 Diagnosen</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {currentData.topDiagnoses.map((diagnosis, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm font-medium">{diagnosis.name}</span>
                <Badge variant="secondary">{diagnosis.count}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Eingabetypen</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {currentData.inputTypes.map((type, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm font-medium">{type.type}</span>
                <Badge variant="outline">{type.count}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* KI-Leistung & Verbrauch */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              KI-Leistung & Feedback
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Fehlerrate</span>
              <span className="text-sm font-medium text-green-600">2.1%</span>
            </div>
            <Progress value={97.9} className="h-2" />
            <Button variant="outline" size="sm" className="w-full">
              <Settings className="h-4 w-4 mr-2" />
              Prompt verbessern
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Verbrauch & Abo-Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Verfügbare Berichte</span>
              <span className="text-sm font-medium">676/1000</span>
            </div>
            <Progress value={67.6} className="h-2" />
            <div className="text-xs text-muted-foreground">
              Nächste Abrechnung: 01.02.2024 (Pro Plan)
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">
                Plan ändern
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                <Download className="h-4 w-4 mr-2" />
                Rechnung
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Medizinisches Themen-Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle>Medizinische Themen-Heatmap</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { area: "Rücken", percentage: 28, trend: "up" },
              { area: "Schulter", percentage: 22, trend: "stable" },
              { area: "Knie", percentage: 19, trend: "down" },
              { area: "Ellenbogen", percentage: 15, trend: "up" },
              { area: "Handgelenk", percentage: 8, trend: "stable" },
              { area: "Fuß", percentage: 5, trend: "up" },
              { area: "Hüfte", percentage: 2, trend: "stable" },
              { area: "Sonstige", percentage: 1, trend: "down" }
            ].map((item, index) => (
              <div key={index} className="text-center p-3 border rounded-lg">
                <div className="text-lg font-bold">{item.percentage}%</div>
                <div className="text-sm text-muted-foreground">{item.area}</div>
                <div className={`text-xs mt-1 ${
                  item.trend === 'up' ? 'text-green-600' : 
                  item.trend === 'down' ? 'text-red-600' : 'text-gray-500'
                }`}>
                  {item.trend === 'up' ? '↗' : item.trend === 'down' ? '↘' : '→'}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Systemhinweise & Support */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Systemhinweise & Support
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
            <div>
              <div className="font-medium text-sm">System-Check erfolgreich</div>
              <div className="text-xs text-muted-foreground">API, PDF-Export und Speicher funktionieren einwandfrei</div>
            </div>
          </div>
          
          <div className="border-t pt-4">
            <div className="text-sm font-medium mb-2">Letzte Updates:</div>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Verbesserte KI-Prompts für Orthopädie (v2.1.3)</li>
              <li>• Neue PDF-Layout-Optionen verfügbar</li>
              <li>• Performance-Optimierungen für große Berichte</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
