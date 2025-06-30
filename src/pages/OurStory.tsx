
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Header } from "@/components/Header";

const OurStory = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50">
      <Header />
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              Unsere Geschichte
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              MedReport entstand aus der Vision, Ärzten mehr Zeit für das zu geben, was wirklich zählt: die Patientenbetreuung.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="p-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-teal-600" />
                  Das Problem
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Ärzte verbringen täglich Stunden mit der Dokumentation und Berichterstellung, 
                  während Patienten warten. Diese wertvolle Zeit sollte der direkten Patientenversorgung zugutekommen.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-teal-600" />
                  Unsere Lösung
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Mit KI-gestützter Automatisierung reduzieren wir den Dokumentationsaufwand um bis zu 80% 
                  und geben Ärzten ihre wertvollste Ressource zurück: Zeit.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Unser Team
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Unser Team besteht aus erfahrenen Ärzten, Softwareentwicklern und KI-Experten, 
              die gemeinsam verstehen, was im Praxisalltag wirklich gebraucht wird.
            </p>
            <Button size="lg" className="bg-teal-600 hover:bg-teal-700">
              Kontakt aufnehmen
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurStory;
