
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Header } from "@/components/Header";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50">
      <Header />
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              Kontakt
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Haben Sie Fragen zu MedReport? Wir sind hier, um Ihnen zu helfen.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Kontaktformular */}
            <Card className="p-8">
              <CardHeader>
                <CardTitle className="text-2xl mb-4">Schreiben Sie uns</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">Vorname</Label>
                    <Input id="firstName" placeholder="Ihr Vorname" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Nachname</Label>
                    <Input id="lastName" placeholder="Ihr Nachname" />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="email">E-Mail</Label>
                  <Input id="email" type="email" placeholder="ihre.email@beispiel.de" />
                </div>
                
                <div>
                  <Label htmlFor="practice">Praxis/Klinik</Label>
                  <Input id="practice" placeholder="Name Ihrer Praxis oder Klinik" />
                </div>
                
                <div>
                  <Label htmlFor="subject">Betreff</Label>
                  <Input id="subject" placeholder="Worum geht es?" />
                </div>
                
                <div>
                  <Label htmlFor="message">Nachricht</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Ihre Nachricht an uns..."
                    rows={5}
                  />
                </div>
                
                <Button className="w-full bg-teal-600 hover:bg-teal-700">
                  Nachricht senden
                </Button>
              </CardContent>
            </Card>

            {/* Kontaktinformationen */}
            <div className="space-y-8">
              <Card className="p-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-teal-600" />
                    E-Mail
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">support@medreport.de</p>
                  <p className="text-gray-600">info@medreport.de</p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="h-5 w-5 text-teal-600" />
                    Telefon
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">+49 89 123 456 78</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Mo-Fr: 9:00 - 17:00 Uhr
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-teal-600" />
                    Adresse
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    MedReport GmbH<br />
                    Maximilianstraße 35<br />
                    80539 München<br />
                    Deutschland
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-teal-600" />
                    Support-Zeiten
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-gray-600">
                    <p>Montag - Freitag: 9:00 - 17:00 Uhr</p>
                    <p>Samstag: 10:00 - 14:00 Uhr</p>
                    <p>Sonntag: Geschlossen</p>
                  </div>
                  <p className="text-sm text-gray-500 mt-3">
                    Notfall-Support außerhalb der Geschäftszeiten verfügbar
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* FAQ Hinweis */}
          <div className="mt-16 text-center">
            <Card className="p-8 bg-teal-50 border-teal-200">
              <CardContent>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Häufige Fragen bereits beantwortet?
                </h3>
                <p className="text-gray-600 mb-6">
                  Schauen Sie in unsere FAQ-Sektion für schnelle Antworten auf die häufigsten Fragen.
                </p>
                <Button variant="outline" className="border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white">
                  FAQ besuchen
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
