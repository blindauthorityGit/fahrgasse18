# FAHRGASSE 18

Website-Grundlage mit Next.js App Router, Sanity Studio, Motion for React und GSAP ScrollTrigger.

## Lokal starten

```powershell
npm install
npm run dev
```

Die Website läuft unter `http://localhost:3000`, das eingebettete Sanity Studio unter `http://localhost:3000/studio`.

## Sanity verbinden

1. In [Sanity Manage](https://www.sanity.io/manage) das Projekt und ein öffentliches Dataset für die Website auswählen. In `.env.local` die Projekt-ID, das Dataset und einen API-Token mit **Viewer**-Rolle als `SANITY_API_READ_TOKEN` setzen. Für die veröffentlichte Website dieselben Variablen beim Hosting setzen. Der Token wird für Entwürfe verwendet.
2. In Sanity unter **API → CORS Origins** die Adressen von Studio und Website erlauben, lokal beispielsweise `http://localhost:3000`. Bei der Origin **Allow credentials** aktivieren. Das eingebettete Studio und seine Vorschau verwenden dieselbe Origin.
3. Einmalig mit einem Konto mit Schreibrechten anmelden und die Startinhalte übernehmen.

   ```powershell
   npx sanity login
   npm run sanity:seed
   ```

   Der Import legt die festen Dokumente mit den bisherigen Texten, Produkten und Bildern an. Bei einer Wiederholung ergänzt er fehlende neue Felder und bewahrt vorhandene Inhalte und Produktreihenfolgen. `npm run sanity:check` prüft die Importdaten und Bildpfade lokal.
4. `npm run dev` starten und `/studio` öffnen. Unter **Inhalte → Sortiment** die Kategorie öffnen. In der Liste **Produkte** lassen sich Einträge hinzufügen und über den Ziehgriff umsortieren. Navigation, Footer und Rechtstexte haben eigene Einträge. Die **Live-Vorschau** zeigt Entwürfe neben dem Formular. Ein Klick auf bearbeitbare Texte und Bilder öffnet das zugehörige Feld.

Die öffentliche Website verwendet weiter die Inhalte aus dem Repository. In der Live-Vorschau werden Sanity-Inhalte und Entwürfe geladen. Für die spätere öffentliche Umstellung beim Hosting `SANITY_PUBLISHED_CONTENT=true` setzen und neu deployen. Dann übernimmt die Website veröffentlichte Sanity-Inhalte und nutzt die Inhalte aus dem Repository als Fallback. Feste Seiten-URLs bleiben Teil der Website.

## Designregeln

`DESIGN.md` ist die visuelle Referenz für die Umsetzung. Die zentralen Farb- und Schriftrollen liegen in `src/app/tokens.css`; responsive Grundstile sind in `src/app/globals.css` definiert.

## Animation

- `motion` (Import aus `motion/react`) für kleine UI- und Eintrittsanimationen.
- `gsap`, `@gsap/react` und `ScrollTrigger` für scrollgebundene Sequenzen und Parallax. Die wiederverwendbare Komponente `src/components/parallax-media.tsx` ist dafür vorbereitet.
- Animationen beachten `prefers-reduced-motion`.

## Befehle

```bash
npm run dev
npm run build
npm run start
npm run lint
```
