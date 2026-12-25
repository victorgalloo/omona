# Logo credits: SuperLeads startup programs (omona.tech/about → Origin)

The "SuperLeads, where I work, is part of" strip on `/about` comes from `PROGRAMAS_SL` in `src/lib/perfil.ts`.
These programs accepted **SuperLeads** (the company Victor works at), not Victor or Omona; acceptances verified in the
victor@superleads.mx inbox. Footnote: "Trademarks belong to their owners; their use does not imply sponsorship or
endorsement." Reviewed 2026-11-24.

## Owner decision (2026-11-24)
Victor (site owner), after being told that Google, AWS and Anthropic require **prior written permission** to use
their logos, decided: «Sí, ponlos» (yes, show them). Since 2026-11-24 all four programs show their official logo.
**Written permission from Google, AWS and Anthropic: pending** (request it and record the answer here).

**Revert:** if an owner asks to remove its logo, set its key to `false` in `LOGO_PROGRAMAS` (`src/lib/perfil.ts`) and
push; that cell falls back to the program name in plain text.

## How they are shown
Files are **byte-identical** to the owner's originals (sha256 below), never recolored or cropped, light-background
full-color versions. Each cell is 120 × 52 px; the visible box is 108 × 40 px: the NVIDIA badge has its own, the other
three sit on a white 108 × 40 plate (light background as each guide asks; clear space 7–11 px top/bottom, 9–18 px on
the sides, plus 20 px column gap). The program name sits underneath. Each logo links to its program page; `alt`
carries the program name.

| Program | File in `public/logos/programas/` | Official source | sha256 | Size |
|---|---|---|---|---|
| Google for Startups Cloud Program | `googleforstartups-cloudprogramidentifier-horizontal-rgb-13.svg` | Official program identifier on https://startup.google.com/cloud/ (`https://www.gstatic.com/marketing-cms/assets/images/aa/b1/cc68de8d4a2cb3d377be3715e9ee/googleforstartups-cloudprogramidentifier-horizontal-rgb-13.svg`). Google publishes no downloadable "Google for Startups" lockup (its header is the Google logo + HTML text), so the name goes underneath instead of building our own lockup | `1119a52aa0fe9ef282d94f035f19190e6ebfc1d97ce713914221af14d26d8214` | 90 × 22 |
| AWS Activate | `powered-by-aws.png` | "Powered by AWS" logo (light-background version) from https://aws.amazon.com/co-marketing/ (`https://d0.awsstatic.com/logos/powered-by-aws.png`, 200 × 72). No public AWS Activate artwork exists (its logo page is gone and required written authorization) | `e794fa14354931946566471329dc7cecee7d319c8d4a15d062902d5c918d8d93` | 72 × 26 |
| NVIDIA Inception | `nvidia-inception-program-badge-rgb-for-screen.svg` | "Download Badge" on https://design.nvidia.com/partners/inception/nvidia-inception-program/member-badge → zip "Inception Badges 8/8/2023", `for-screen/…-rgb-for-screen.svg`. Members may use it on their web pages; colors unchanged; 30 px digital minimum; one NVIDIA eye of clear space | `d2f1fc25616ba02933506b21fa668289169e58ac4c76b5f7f209f2632f289f2e` | 120 × 52 (box ~108 × 40) |
| Claude Startups (Anthropic) | `claude-logo-slate.svg` | Official press kit https://www.anthropic.com/press-kit (redirects to `https://assets.claude.com/ae59ca4ca194dac9c9dc3bc78c5829468cb0e8af.zip`) → `Claude logos/1 Claude logo/SVG/Claude logo - Slate.svg` (renamed without spaces; content untouched) | `02737f748297f2c6e4863b775809038bda8549c7297e57070ed9e5ceafdf2871` | 82 × 18 |

## Guidelines that ask for permission (why it is pending)
- **Google:** "Google for Startups Cloud Program – Social Sharing Guidance" (Jul 2023): plain text is fine; the Google
  Cloud logo needs prior approval from Cloud Brand & Creative. https://about.google/brand-resource-center/guidance/partnerships/.
- **AWS:** https://aws.amazon.com/trademark-guidelines/: "Powered by AWS" is licensed to customers to identify content
  that uses AWS (SuperLeads does), but "never… to indicate an affiliation with AWS"; the AWS Activate logo needs
  written authorization.
- **Anthropic:** https://www.anthropic.com/legal/trademark-guidelines: "materials we approve beforehand"; contact
  marketing@anthropic.com.

## Permission requests (record date and answer here)
- Google Cloud: SuperLeads' Cloud Program contact, with a mock-up. — pending
- AWS: SuperLeads' AWS Startups team. — pending
- Anthropic: marketing@anthropic.com. — pending

## Home header strip «Trabajamos con» (`TIRA_MARCAS` in `src/lib/perfil.ts`)

Owner feedback (2026-11-30): «se ve raro y hay logos que no son oficiales». Until then the strip mixed a grey-recolored
Claude logo, a recolored Nous Research mark standing in for Hermes Agent, a recolored Strands symbol, and «Amazon Bedrock»
and «NVIDIA» typed in the site font. Since 2026-11-30 every brand shows its owner's artwork, **byte-identical, never
recolored, cropped or redrawn**, light-background version. Never type a brand name in the site font in place of its logo.

| Brand | File | Official source | sha256 |
|---|---|---|---|
| AWS | `public/logos/programas/powered-by-aws.png` | same file as above | (above) |
| Claude | `public/logos/programas/claude-logo-slate.svg` | same file as above | (above) |
| NVIDIA Inception | `public/logos/programas/nvidia-inception-program-badge-rgb-for-screen.svg` | same file as above (shown at 48 px tall on desktop, 39 px on phones; 30 px minimum) | (above) |
| Hermes Agent | `public/logos/oficiales/hermes-agent-icon-master.svg` | `assets/icon-master.svg` in github.com/NousResearch/hermes-agent (MIT repo); the project has no light-background wordmark, so the name sits beside the icon | `6c4968c1a46f104559684826ed8061fad6052711ff0af9c6b36a6ce674536684` |
| Strands Agents | `public/logos/oficiales/strands-agents-logo-header-light.svg` | `site/src/assets/logo-header-light.svg` in github.com/strands-agents/docs (Apache-2.0 repo) | `97e3ff43e65d68cbee4e0792b5542addc2b840a9da1459fbe6b6192709289128` |

Open points the owner knows about (reported 2026-11-30): the NVIDIA Inception membership is in SuperLeads' name; AWS says
«Powered by AWS» identifies content that uses AWS (Omona's agents run on Amazon Bedrock) but is not for implying affiliation;
written permission from AWS and Anthropic is still pending (see above). **Revert:** delete the brand's entry in `TIRA_MARCAS`.

Other logos on the site (home "I contribute to / I build on" strip) are documented in the omona-tech skill and
`src/lib/perfil.ts` (`CONTRIBUYO`, `CONSTRUYO_SOBRE`).

## Home image: the lighthouse (`public/portada/faro-puntos.webp` and `faro-puntos-600.webp` on the blue band, `faro-blanco.webp` on white; `src/components/site/FaroHero.tsx`)

Owner (2026-12-01), about the light lighthouse ad: «Me encanta, esto debe de ser el header». Not a logo: a public-domain
engraving, cropped. On the blue band it is turned into a white halftone dot screen with transparency and has no rays;
on white it keeps the engraving with drawn rays behind it.

- **Work:** «Vuurtoren van Blankenberge», Rijksmuseum RP-P-1910-3985, 1850–1899.
- **License:** CC0 (public domain).
- **Source:** https://commons.wikimedia.org/wiki/File:Vuurtoren_van_Blankenberge,_RP-P-1910-3985.jpg

## Iceberg del héroe (`public/portada/iceberg.webp` e `iceberg-movil.webp`; `src/components/site/IcebergHero.tsx`)
- **Dibujo propio**, generado por `~/Recursos-Omona/anuncios/iceberg/web.py`. No usa fotos ni grabados de nadie: no lleva crédito ni licencia de terceros.

## Letra del titular del héroe (`src/app/fonts/SofiaSansExtraCondensed-latin.woff2`)
- Sofia Sans Extra Condensed, de Lettersoup. **Licencia:** SIL Open Font License 1.1 (texto en `src/app/fonts/SofiaSansExtraCondensed-OFL.txt`). Recorte latino del archivo variable.

## Buzo de la sección «Empleados digitales» (`public/portada/buzo-blanco.webp`)
Dos láminas de Louis Figuier, «Les Merveilles de la science», tomo 4, París, c. 1870. Dominio público (Wikimedia Commons).
- Buzo: Fig. 418, «Plongeur revêtu de l'habit en caoutchouc et du réservoir-régulateur».
  https://commons.wikimedia.org/wiki/File:T4-_d659_-_Fig._418_%E2%80%94_Plongeur_rev%C3%AAtu_de_l%E2%80%99habit_en_caoutchouc.png
- Linterna: Fig. 407, «Lampe sous-marine de Cabirol».
  https://commons.wikimedia.org/wiki/File:T4-_d649_-_Fig._407_%E2%80%94_Lampe_sous-marine_de_Cabirol.png
Se quitó el fondo marino, se prolongó la escala y los rayos de la linterna son dibujo nuevo.

## Entrada de la portada, «Con el apoyo de» (`APOYOS` en `src/components/site/Apoyos.tsx`; archivos en `public/logos/apoyos/`)

Bajados el 23-dic-2026 del sitio de cada dueño. Son los archivos originales, **byte por byte**: sin recolorear, recortar ni
deformar. Entran solo con opacidad, no se mueven y van sobre la parte desenfocada del anillo; el vidrio no los refracta.

| Apoyo | Archivo | Fuente oficial | Licencia o guía | sha256 |
|---|---|---|---|---|
| AWS for Startups | `powered-by-aws-white.png` (200 × 72) | https://aws.amazon.com/co-marketing/, «For dark backgrounds» (`https://d0.awsstatic.com/logos/powered-by-aws-white.png`) | https://aws.amazon.com/trademark-guidelines/ | `764532442dcbaa3b49cf400314d8d82697802c2a4d7caefee845be91a2ec9c5c` |
| NVIDIA Inception | `nvidia-logo-horiz-1cwht-16x9-prv.png` (1920 × 1080) | https://nvidianews.nvidia.com/multimedia/corporate/nvidia-logos, logotipo horizontal, blanco de un color (`https://iprsoftwaremedia.com/219/files/202512/692f56f63d6332f89cbbc593_nvidia-logo-horiz-1cwht-16x9/nvidia-logo-horiz-1cwht-16x9_cacd4eb7-f952-42d0-8150-80965386d0eb-prv.png`) | https://www.nvidia.com/en-us/about-nvidia/legal-info/logo-brand-usage/ | `7587ac06f620ce6ea6ecff66c78cdb7ef72afb459247956afbb064c86ac23647` |
| PostHog | `posthog-logo-white.svg` | https://brand.posthog.com/logo, «Light logo» (`https://brand.posthog.com/logo/posthog-logo-white.svg`) | Misma página, «Using the PostHog logo» | `1b1f0cf2569fca2d3dcd555ecb7b42624364bc2a1b7af76085e0dd7b89fcb456` |

- **AWS.** La versión para fondo oscuro trae la sonrisa en naranja; AWS no publica una toda blanca ni una más grande en esa
  página, por eso nunca pasa de unos 212 px de ancho. No hay arte público de «AWS for Startups»: lo dice el rótulo. La licencia es para
  señalar contenido que usa AWS y prohíbe usar el logo para indicar afiliación. **Permiso escrito: pendiente.**
- **NVIDIA.** El paquete «Download Badge» de Inception (zip «Inception Badges 8/8/2023») solo trae la insignia a color y en
  negro, no en blanco. La guía prefiere dos colores y deja el blanco de un color para cuando no se puede reproducir. Exige
  autorización escrita y contraste de 10:1. El archivo viene sobre negro opaco: se publica
  `nvidia-logo-horiz-1cwht-16x9-transparente.png`, el mismo dibujo con ese negro hecho transparencia (sobre negro, idéntico pixel a pixel). **Permiso escrito: pendiente.**
- **PostHog.** Permite el logo blanco sobre fondo oscuro, sin animarlo ni sugerir que patrocina o respalda. Victor pidió
  publicarlo el 24-dic-2026; falta archivar la constancia del programa a nombre de Omona. Quitarlo es borrar su línea.
