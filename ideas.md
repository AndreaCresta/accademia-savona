# Ideas di Design — L'Accademia di Savona

## Approccio 1: Atelier Parisien

<response>
<text>
**Design Movement:** Art Nouveau contemporaneo rivisitato in chiave luxury beauty

**Core Principles:**
- Eleganza asimmetrica: nessun layout centrato, composizioni editoriali che respirano
- Contrasto caldo: bianco puro contro oro champagne e rosa cipria
- Tipografia come ornamento: serif display grandi e coraggiosi come elemento decorativo
- Texture sensoriale: grain sottile, bokeh dorato, separatori ornamentali

**Color Philosophy:**
Bianco puro (#FFFFFF) come tela, rosa nude (#F9F0EC) come sfondo caldo, oro champagne (#C9A065) come accento nobile. Il colore racconta lusso accessibile, femminilità sofisticata, non ostentazione.

**Layout Paradigm:**
Colonne asimmetriche (40/60, 60/40) che si alternano nelle sezioni. Testo che "fluttua" accanto alle immagini con margini generosi. Nessuna griglia rigida — composizione editoriale ispirata ai magazine di moda.

**Signature Elements:**
- Linee oro sottili (1px) come separatori ornamentali con piccoli diamanti centrali
- Numeri grandi in Cormorant Garamond come sfondo decorativo semi-trasparente
- Badge "ESTB 2012" in stile sigillo/timbro vintage

**Interaction Philosophy:**
Ogni interazione è deliberata e fluida. Hover sulle card: lift gentile + ombra champagne. Bottoni con shimmer dorato. Scroll reveal con stagger elegante.

**Animation:**
- Page load: fade-in staggered da sinistra per navbar, dal basso per hero
- Scroll: elementi in salita (y: 40 → 0) con opacity
- Card: translateY(-6px) + box-shadow oro sull'hover
- Contatori GSAP: count-up con easing expo.out
- Navbar: trasparente → bianca con shadow sottile allo scroll

**Typography System:**
- Display: Cormorant Garamond 700 (headline grandi, eleganza femminile)
- Body: DM Sans 400/500 (leggibilità moderna)
- Accent: Great Vibes (sottotitoli decorativi, citazioni)
</text>
<probability>0.08</probability>
</response>

---

## Approccio 2: Studio Minimalista Nordico-Italiano

<response>
<text>
**Design Movement:** Minimalismo italiano con influenze scandinave

**Core Principles:**
- Spazio come lusso: spaziature enormi, pochissimi elementi per sezione
- Tipografia dominante: testo grande come elemento visivo primario
- Monocromatismo caldo: solo bianco, crema e un tocco di oro
- Struttura rigorosa ma non fredda

**Color Philosophy:**
Quasi monocromatico. Bianco e crema dominano, l'oro appare solo come accento puntuale (bordi, icone, numeri). Il rosa è quasi assente — solo come sfondo alternato leggerissimo.

**Layout Paradigm:**
Full-width sections con un solo elemento dominante per sezione. Testo enorme (120px+) che occupa tutta la larghezza. Immagini come blocchi pieni senza bordi.

**Signature Elements:**
- Testo display enorme come sfondo decorativo
- Linee orizzontali sottilissime come separatori
- Fotografie in bianco e nero con overlay oro

**Interaction Philosophy:**
Interazioni quasi impercettibili. Tutto avviene lentamente. Hover: solo un cambio colore sottile. Scroll: parallax lentissimo.

**Animation:**
- Tutto molto lento (durata 1.2-2s)
- Clip-path reveal per le immagini
- Testo che si rivela lettera per lettera

**Typography System:**
- Display: Playfair Display 900 (molto grande, molto bold)
- Body: Jost 300 (leggerissimo)
- Accent: nessuno script — solo maiuscole spaziate
</text>
<probability>0.05</probability>
</response>

---

## Approccio 3: Luxury Beauty Editorial (SCELTO)

<response>
<text>
**Design Movement:** Editorial luxury beauty — ispirato a OPI Academy, Alessandro International, Vogue Beauty

**Core Principles:**
- Calore aspirazionale: ogni sezione evoca il desiderio di far parte di questo mondo
- Gerarchia visiva forte: headline grandi, sottotitoli script, body leggibile
- Alternanza ritmica: sezioni bianche e rosa cipria si alternano creando respiro
- Dettagli artigianali: ornamenti oro, badge sigillo, texture grain

**Color Philosophy:**
Bianco puro come base di lusso. Rosa cipria (#F9F0EC) come calore femminile. Oro champagne (#C9A065) come firma del brand. Marrone scuro (#1A1A1A) per il testo. Rosa antico (#D4A5A5) come accento secondario. La palette racconta una storia di cura, professionalità e bellezza senza eccessi.

**Layout Paradigm:**
Layout editoriale con sezioni a due colonne asimmetriche (55/45), hero a piena altezza con composizione centrata ma con elementi decorativi asimmetrici. Card corsi in griglia 3 colonne con hover eleganti. Navbar con logo centrato e voci ai lati.

**Signature Elements:**
- Particelle/bokeh dorati nell'hero (canvas animato)
- Separatori sezione con linea oro + ornamento centrale (◆)
- Numeri sezione in Cormorant Garamond semi-trasparenti come sfondo decorativo

**Interaction Philosophy:**
Ogni scroll è un'esperienza. Elementi che emergono con grazia. Bottoni con shimmer dorato. WhatsApp flottante discreto ma sempre presente.

**Animation:**
- Hero: stagger reveal testo (0.1s delay tra elementi) + fade-in immagine da destra
- Scroll: y: 50 → 0 + opacity 0 → 1 con Framer Motion
- Card corsi: translateY(-6px) + box-shadow champagne sull'hover
- Contatori: GSAP count-up con easing expo.out al trigger scroll
- Navbar: backdrop-blur + shadow allo scroll
- Bottoni: shimmer dorato animato con CSS keyframes

**Typography System:**
- Display: Cormorant Garamond 600/700 (headline, titoli sezione)
- Body: DM Sans 400/500 (paragrafi, descrizioni)
- Accent Script: Great Vibes (sottotitoli decorativi, citazioni)
- Mono/Label: DM Sans 500 uppercase letterspaced (badge, label)
</text>
<probability>0.09</probability>
</response>
