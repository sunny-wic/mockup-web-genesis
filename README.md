# MedReport – KI-gestützte medizinische Berichtserstellung

MedReport ist eine moderne Webanwendung zur schnellen und strukturierten Erstellung medizinischer Berichte mit Unterstützung durch Künstliche Intelligenz (OpenAI). Die App richtet sich an Ärzt:innen und medizinisches Fachpersonal, die ihre Dokumentation effizienter gestalten möchten.

## Lovable Projekt
Dieses Projekt wurde mit [Lovable](https://lovable.dev/) erstellt und kann auch direkt dort bearbeitet und weiterentwickelt werden:

👉 [Zum Lovable-Projekt](https://lovable.dev/projects/ffc044d8-bf42-4f97-bb53-11602a27fb0a)

Änderungen, die du in Lovable vornimmst, werden automatisch in dieses Repository übernommen (und umgekehrt).

## Features
- **Eingabe von Patientendaten und medizinischen Informationen**
- **Automatische Generierung von Anamnese, Befund, Diagnose und weiterem Vorgehen** durch KI
- **Vorschau des Berichts** im ansprechenden Layout
- **Download als PDF**
- **Moderne UI mit React, Vite, Tailwind CSS**

## Installation & Start

### Voraussetzungen
- [Node.js](https://nodejs.org/) (empfohlen: Installation via [nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- npm (wird mit Node.js installiert)

### Schritte

```sh
# 1. Repository klonen
 git clone <REPO_URL>
 cd <PROJEKTORDNER>

# 2. Abhängigkeiten installieren
npm install

# 3. Entwicklungsserver starten
npm run dev
```

Die App ist dann unter der im Terminal angezeigten Adresse (z.B. http://localhost:5173) erreichbar.

## OpenAI API Key
Für die Nutzung der KI-Funktionalität ist ein OpenAI API Key erforderlich. Im aktuellen Stand ist dieser im Code hinterlegt. Für produktive Nutzung sollte der Key sicher verwaltet werden (z.B. über Umgebungsvariablen).

## Technologien
- React
- Vite
- TypeScript
- Tailwind CSS
- OpenAI API
- jsPDF & html2canvas (für PDF-Export)

## Lizenz
MIT License

---

**Hinweis:**
Diese App ist ein Beispielprojekt und nicht für den produktiven Einsatz in der Patientenversorgung freigegeben.
