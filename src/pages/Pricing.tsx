
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Header } from "@/components/Header";

const Pricing = () => {
  const pricingPlans = [
    {
      name: "Pay per Use",
      price: "1€",
      period: "pro Bericht",
      description: "Perfekt für gelegentliche Nutzung",
      features: [
        "1€ pro generiertem Bericht",
        "Keine monatlichen Kosten",
        "Sofortige Abrechnung",
        "Alle Premium-Features",
        "E-Mail Support"
      ],
      popular: false,
      buttonText: "Jetzt starten"
    },
    {
      name: "Standard",
      price: "75€",
      period: "für bis zu 100 Berichte",
      description: "Ideal für kleine bis mittlere Praxen",
      features: [
        "Bis zu 100 Berichte pro Monat",
        "0,75€ pro Bericht",
        "Alle Premium-Features",
        "Prioritäts-Support",
        "Erweiterte Analytics",
        "Team-Funktionen"
      ],
      popular: true,
      buttonText: "Standard wählen"
    },
    {
      name: "Premium",
      price: "200€",
      period: "für bis zu 500 Berichte",
      description: "Für große Praxen und Kliniken",
      features: [
        "Bis zu 500 Berichte pro Monat",
        "0,40€ pro Bericht",
        "Alle Premium-Features",
        "24/7 Premium Support",
        "Advanced Analytics & Reporting",
        "API-Zugang",
        "Custom Integrationen",
        "Dedicated Account Manager"
      ],
      popular: false,
      buttonText: "Premium wählen"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="container mx-auto px-4 py-12 flex-1">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Wählen Sie Ihren Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Flexible Preisoptionen für jede Praxisgröße. Starten Sie noch heute mit der automatisierten Berichterstellung.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative ${plan.popular ? 'border-teal-500 border-2 shadow-lg' : 'border-gray-200'}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-teal-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Beliebteste Option
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl font-bold text-gray-900">
                  {plan.name}
                </CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-teal-600">{plan.price}</span>
                  <span className="text-gray-600 ml-1">{plan.period}</span>
                </div>
                <CardDescription className="text-gray-600 mt-2">
                  {plan.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="h-5 w-5 text-teal-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-teal-600 hover:bg-teal-700' 
                      : 'bg-gray-900 hover:bg-gray-800'
                  } text-white`}
                  size="lg"
                >
                  {plan.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600">
            Alle Pläne beinhalten eine 14-tägige kostenlose Testphase. 
            <br />
            Keine Einrichtungsgebühren. Jederzeit kündbar.
          </p>
        </div>

        <div className="mt-16 bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Häufig gestellte Fragen
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Kann ich jederzeit wechseln?
              </h3>
              <p className="text-gray-600">
                Ja, Sie können jederzeit zwischen den Plänen wechseln. Änderungen werden am Ende Ihres aktuellen Abrechnungszeitraums wirksam.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Was passiert bei Überschreitung?
              </h3>
              <p className="text-gray-600">
                Bei Standard und Premium können zusätzliche Berichte für 1€ pro Bericht erstellt werden.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Gibt es eine Mindestlaufzeit?
              </h3>
              <p className="text-gray-600">
                Nein, alle Pläne sind monatlich kündbar. Pay per Use hat keine Mindestlaufzeit.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Welche Zahlungsmethoden akzeptieren Sie?
              </h3>
              <p className="text-gray-600">
                Wir akzeptieren alle gängigen Kreditkarten, SEPA-Lastschrift und Rechnung für Geschäftskunden.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
