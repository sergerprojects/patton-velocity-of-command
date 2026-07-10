# Patton — The Velocity of Command

An immersive, evidence-based field dossier on George S. Patton: his formation,
campaigns, command system, controversies, death, and cultural legacy.

The experience is a single long-form narrative built with Next.js, React, and
vinext. It uses public-domain archival material from U.S. government collections
and links readers directly to the Library of Congress, U.S. Army histories, the
National WWII Museum, ABMC, and other institutional sources.

## Run locally

Requires Node.js `>=22.13.0`.

```bash
npm install
npm run dev
```

## Validate

```bash
npm run lint
npm test
```

`npm test` builds the site and checks the server-rendered dossier, metadata,
historical content landmarks, archival assets, accessibility affordances, and
removal of the temporary starter experience.

## Editorial approach

- Dates and career milestones follow the Library of Congress chronology.
- Campaign claims are checked against official Army histories and institutional
  scholarship.
- Variable wartime totals are presented as reported figures, not false precision.
- The narrative treats Patton's battlefield accomplishments alongside the
  hospital assaults, Biscari command-climate questions, Task Force Baum, and his
  antisemitic and racist postwar diary entries.

The local source archive lives under `public/archive/`; image provenance is
identified in the experience footer and nearby captions.

Moving images and sound are self-hosted with public provenance: excerpts from
United News newsreels (U.S. Office of War Information, preserved by the
National Archives and mirrored at the Internet Archive) and an off-air radio
recording of Patton's 1945 Los Angeles homecoming speech (Internet Archive).
Wartime newsreel narration is presented as part of the record, not as
historical judgment.
