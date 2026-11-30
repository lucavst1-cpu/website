/**
 * All site copy, in one place, in both languages.
 *
 * The markup lives once and takes a language. Duplicating components per language is
 * how bilingual sites drift: a fix lands in one and not the other, and six months
 * later the two pages say different things.
 *
 * Dutch is Flemish usage and takes the formal "u", which is what a municipal adviser
 * or a facilities manager expects from an organisation they have never met.
 *
 * NOT translated, deliberately:
 *   - "Maintain Resilience". D31 says the words are permanent and never restyled, so
 *     they are treated as a fixture rather than as copy. Say the word if the Dutch
 *     page should carry a Dutch line instead.
 *   - "Analyse" and "Adapt" as pillar names. "Analyse" is identical in Dutch, and
 *     keeping the pair intact holds the two sections together across both languages
 *     (D7). The Dutch verb pair would be "Analyseren / Aanpassen" if preferred.
 */

export type Lang = "en" | "nl";

export const LANGS: Lang[] = ["en", "nl"];

export const pathFor = (lang: Lang) => (lang === "en" ? "/" : "/nl/");

const en = {
  meta: {
    title: "Maintain Resilience",
    description:
      "Cool Down analyses overheating in the built environment and develops adaptive solutions. We are looking for pilot partners.",
    langName: "English",
    otherLangName: "Nederlands",
    skip: "Skip to content",
  },

  nav: {
    cta: "Become a pilot partner",
  },

  problem: {
    kicker: "01 / The Problem",
    lead: { before: "Heat-mortality risk is ", em: "67% higher", after: " in the most built-up places than in the least built-up." },
    leadSrc: "Nature Communications, 2023 · 85 European cities · interquartile range 46–91%",
    lead2: {
      before: "And labour productivity starts to fall between ",
      em: "24 and 26 °C",
      after: ", which an ordinary office or workshop passes on a summer afternoon.",
    },
    lead2Src:
      "International Labour Organization, cited in Environmental Science and Policy, 2025",
    pivot: "The first number is why a city acts. The second is why a company would.",
    body:
      "What differs between the most built-up places and the least is not the weather. It is the surface. Stone, asphalt and brick take heat in through the day and give it back through the night, and the ground that holds the most of it is the ground people live and work on.",
    figures: [
      { n: "+45%", t: "mortality risk on extreme heat days, urban against surrounding rural", src: "Nature Communications, 2023 · 85 cities · IQR 30–61%" },
      { n: "€192", t: "social cost of urban-heat-island mortality, per adult, per year", src: "Nature Communications, 2023 · IQR €142–296" },
      { n: "0.3–0.5%", t: "of European GDP lost each year to heatwave productivity losses", src: "Nature Communications, 2023 · above 1% in southern Europe" },
      { n: "+6.2%", t: "more injuries among industrial workers during heatwaves", src: "Xiang et al. 2014, cited in Environmental Science and Policy, 2025" },
    ],
    paradoxTitle: "And the obvious answer makes it worse.",
    paradoxBody:
      "Air conditioning does not remove heat. It moves it out of a building and into the street. Intensive use during a heatwave can raise local outdoor temperature by up to 2 °C, and Paris now treats conventional air conditioning as potentially maladaptive. One in five European homes has it. Energy demand for space cooling is projected to rise from 2,020 TWh in 2016 to 6,200 TWh by 2050.",
    paradoxSrc: "Energy Policy Group, 2026 · IEA · UNEP and RMI, 2021",
    turn:
      "So the cost is real, it is rising, and almost nobody can see it where it would change a decision. Not nationally. At the scale of one site, one building, one square. That is the number that would justify acting, and it is the number nobody has.",
  },

  analyse: {
    kicker: "02 / Analyse",
    lead: "We measure what the maps leave out.",
    body:
      "Heat maps of a city are built largely on air temperature, from a limited number of points. Air temperature is not what a body feels, and it is not what a surface stores. Neither one shows up at the scale of a single site. So we measure at the site, and we measure the things that decide whether a place stays usable.",
    tableHead: ["Quantity", "Symbol", "Unit", "What it settles"],
    tableLabel: "What we measure",
    quantities: [
      { name: "Air temperature", symbol: "Ta", unit: "°C", settles: "The number the city's maps already carry." },
      { name: "Surface temperature", symbol: "Ts", unit: "°C", settles: "What the ground is storing through the day and giving back at night." },
      { name: "Mean radiant temperature", symbol: "Tmrt", unit: "°C", settles: "What a body standing there actually feels. This is the gap.", lead: true },
      { name: "Relative humidity", symbol: "RH", unit: "%", settles: "Whether evaporation can still do any work." },
      { name: "Wind speed", symbol: "v", unit: "m/s", settles: "Whether cooling reaches the place at all, or is blocked by its own form." },
      { name: "Indoor temperature", symbol: "Ti", unit: "°C", settles: "From the building's own thermostat or management system." },
    ],
    needLabel: "What we need from you",
    need: [
      "Energy used for cooling, and where the peaks fall",
      "Hours lost, output missed or work stopped on hot days",
      "Sick leave across heat days, against a normal week",
      "Whatever your prevention service already records",
      "Footfall or terrace turnover, for hospitality and retail",
    ],
    needNote: "Not all of it. What you already have is enough to start.",
    getLabel: "What you receive",
    get: [
      "A heat profile of your site, showing where, when and how much",
      "What that heat costs you, broken down by category",
      "A ranked list of what would change it, and by how much",
    ],
    getNote: "Yours to use. Named or anonymous in anything we publish, whichever you prefer.",
    statN: "+13%",
    statT: "higher cooling load in urban buildings than in comparable rural ones, from the urban heat island alone",
    statSrc: "CRC for Low Carbon Living, 2017",
    firsthand:
      "Roughly one company in ten acts from conviction and one in ten because of regulation. The other eight need to see the return first.",
    firsthandSrc:
      "From our own interviews, 2026 · a single conversation, not a survey. Treat it as what we heard, not as a statistic",
    askTitle: "We are looking for sites to measure.",
    askBody:
      "The sensors and the installation are being built now, and will be ready by the time we have a partner. What we are looking for first is the site, and an organisation willing to look at its own numbers with us.",
    doors: [
      { n: "A", t: "I have a site worth measuring" },
      { n: "B", t: "I have data, models or expertise to contribute" },
    ],
  },

  adapt: {
    kicker: "03 / Adapt",
    lead: "An integrated solution for comfortable places within the built environment.",
    body:
      "Integrated is a conclusion, not a hedge. Water, greenery, shade and reflective materials together cool more than the sum of what each does alone, and cities and companies tend to rely on one technique at a time. These are the directions we are working through. None of them is a product yet.",
    lanesLabel: "Solution directions under exploration",
    lanes: [
      ["shade", "shading", "solar shading", "shade sails", "canopies", "pergolas", "awnings", "parasols", "*shelter", "overhangs", "louvres"],
      ["vegetation", "greenery", "planting", "trees", "tree canopy", "climbers", "green facades", "green roofs", "hedges", "*lingering", "shrubs", "parkland", "*rest"],
      ["water", "misting", "fountains", "water retention", "buffering", "wadis", "evaporation", "*relief", "spray", "shallow water", "ponds"],
      ["de-sealing", "unsealing", "depaving", "permeable surfaces", "reflective materials", "cool materials", "cool roofs", "light surfaces", "high-albedo", "*thermal comfort", "planting space", "root volume", "tree bunkers", "substrate", "soil"],
      ["cooling furniture", "adaptive furniture", "benches", "seating", "*somewhere to sit", "ventilation", "night ventilation", "ventilation corridors", "chimney effect", "orientation", "street canyons", "temporary structures", "removable systems", "*somewhere to stay", "combinations"],
    ],
    sameA: { n: "−10 °C", t: "felt temperature under shade sails over a street, on the hottest day" },
    sameB: { n: "−10 °C", t: "felt temperature under trees, raised planters and mobile planting" },
    sameArg: "The same number. One of them can be standing by next summer, the other once the trees have grown.",
    sameSrc: "Bruxelles Environnement, 2023 · PET, simulated on the hottest day",
    comboLabel: "Why combinations, measured",
    combo: [
      { n: "1.89 K", t: "average peak temperature reduction from one technology" },
      { n: "2.26 K", t: "from two or more combined" },
      { n: "1.4–5.8 K", t: "water, greenery, shading and reflective pavements used together" },
    ],
    comboSrc: "CRC for Low Carbon Living, 2017",
    limitsLabel: "And what does less",
    limitsBody:
      "Climbing plants on a facade lower felt temperature by about 4 °C. Permeable surfaces and low vegetation do almost nothing in drought, and up to 5 °C when the soil is moist. We would rather tell you that now than after a measurement.",
    limitsSrc: "Bruxelles Environnement, 2023",
    dateTitle: "May 2027.",
    dateBody:
      "That is when we intend to have an integrated system to put in front of a partner. Until then this section is a direction and a commitment, not a catalogue.",
  },

  contact: {
    kicker: "04 / Become a pilot partner",
    lead: "We are looking for sites to measure, and for people who know more than we do.",
    body:
      "Nothing is committed by getting in touch. The first step is a conversation about whether your site is a fit and what data you already have. If it goes further, you get a diagnosis of what heat costs you. If it does not, you have lost an hour.",
    doorsLegend: "What would you be bringing?",
    doors: [
      { value: "site", label: "A site worth measuring" },
      { value: "data", label: "Data, models or expertise" },
      { value: "other", label: "Something else" },
    ],
    name: "Name",
    organisation: "Organisation",
    role: "Role",
    email: "Email",
    message: "Anything we should know",
    optional: "optional",
    send: "Send",
    sideLabel: "What happens to what you send",
    directLabel: "Or write to us directly",
    directNote: "We read everything. A reply usually takes a few days rather than a few hours.",
    noscript: "This form works without JavaScript. If anything goes wrong, write to",
    status: {
      sending: "Sending.",
      ok: "Thank you. Your message is stored and someone will reply to you directly.",
      checkFields: "Please check the fields marked below.",
      failed: "Something went wrong and nothing was saved. Please write to us directly instead.",
      invalid: "Some details were missing. Please check the form and send it again.",
      offline:
        "We could not reach the server, so nothing was saved. Please check your connection or write to us directly.",
    },
  },

  foot: {
    creditsLabel: "Organisations we spoke with during our research",
    creditsNote:
      "Listed as research contacts. None of them is a partner in this work, and none of them endorses it.",
    about:
      "A start-up project from the Sustainable Innovation and Entrepreneurship course at Antwerp Management School. Research and development stage.",
    privacy: "Privacy",
  },
};

const nl: typeof en = {
  meta: {
    title: "Maintain Resilience",
    description:
      "Cool Down analyseert oververhitting in de gebouwde omgeving en ontwikkelt adaptieve oplossingen. We zoeken pilootpartners.",
    langName: "Nederlands",
    otherLangName: "English",
    skip: "Naar de inhoud",
  },

  nav: {
    cta: "Word pilootpartner",
  },

  problem: {
    kicker: "01 / Het probleem",
    lead: { before: "Het risico op hittesterfte ligt ", em: "67% hoger", after: " op de sterkst verharde plekken dan op de minst verharde." },
    leadSrc: "Nature Communications, 2023 · 85 Europese steden · interkwartielafstand 46–91%",
    lead2: {
      before: "En de arbeidsproductiviteit begint al te dalen tussen ",
      em: "24 en 26 °C",
      after: ". Een gewoon kantoor haalt dat op een zomernamiddag.",
    },
    lead2Src:
      "Internationale Arbeidsorganisatie, geciteerd in Environmental Science and Policy, 2025",
    pivot:
      "Het eerste cijfer verklaart waarom een stad ingrijpt. Het tweede waarom een bedrijf dat zou doen.",
    body:
      "Wat de sterkst verharde plekken van de minst verharde onderscheidt, is niet het weer. Het is het oppervlak. Steen, asfalt en baksteen nemen overdag warmte op en geven die 's nachts weer af, en de grond die er het meeste van vasthoudt is de grond waarop mensen wonen en werken.",
    figures: [
      { n: "+45%", t: "hoger sterfterisico op extreme hittedagen, stedelijk tegenover het omliggende platteland", src: "Nature Communications, 2023 · 85 steden · IQR 30–61%" },
      { n: "€192", t: "maatschappelijke kost van hittesterfte door het stedelijk hitte-eiland, per volwassene per jaar", src: "Nature Communications, 2023 · IQR €142–296" },
      { n: "0,3–0,5%", t: "van het Europese bbp dat jaarlijks verloren gaat aan productiviteitsverlies tijdens hittegolven", src: "Nature Communications, 2023 · meer dan 1% in Zuid-Europa" },
      { n: "+6,2%", t: "meer arbeidsongevallen bij industriële werknemers tijdens hittegolven", src: "Xiang e.a. 2014, geciteerd in Environmental Science and Policy, 2025" },
    ],
    paradoxTitle: "En de voor de hand liggende oplossing maakt het erger.",
    paradoxBody:
      "Airco verwijdert geen warmte. Airco verplaatst warmte van binnen naar de straat. Intensief gebruik tijdens een hittegolf kan de lokale buitentemperatuur met tot 2 °C doen stijgen, en Parijs beschouwt klassieke airco intussen als mogelijk maladaptief. Eén op de vijf Europese woningen heeft er een. De energievraag voor koeling zou stijgen van 2.020 TWh in 2016 naar 6.200 TWh in 2050.",
    paradoxSrc: "Energy Policy Group, 2026 · IEA · UNEP en RMI, 2021",
    turn:
      "De kost is dus reëel, hij stijgt, en bijna niemand ziet hem op de plek waar hij een beslissing zou veranderen. Niet nationaal. Op de schaal van één site, één gebouw, één plein. Dat is het cijfer dat ingrijpen zou verantwoorden, en net dat cijfer heeft niemand.",
  },

  analyse: {
    kicker: "02 / Analyse",
    lead: "Wij meten wat de kaarten niet tonen.",
    body:
      "Hittekaarten van een stad zijn grotendeels gebaseerd op luchttemperatuur, van een beperkt aantal meetpunten. Luchttemperatuur is niet wat een lichaam voelt, en het is niet wat een oppervlak opslaat. Geen van beide is zichtbaar op de schaal van één site. Daarom meten we ter plaatse, en meten we wat bepaalt of een plek bruikbaar blijft.",
    tableHead: ["Grootheid", "Symbool", "Eenheid", "Wat het uitmaakt"],
    tableLabel: "Wat we meten",
    quantities: [
      { name: "Luchttemperatuur", symbol: "Ta", unit: "°C", settles: "Het cijfer dat de stadskaarten al hebben." },
      { name: "Oppervlaktetemperatuur", symbol: "Ts", unit: "°C", settles: "Wat de grond overdag opslaat en 's nachts teruggeeft." },
      { name: "Gemiddelde stralingstemperatuur", symbol: "Tmrt", unit: "°C", settles: "Wat iemand die er staat werkelijk voelt. Dit is het gat.", lead: true },
      { name: "Relatieve luchtvochtigheid", symbol: "RH", unit: "%", settles: "Of verdamping nog iets kan doen." },
      { name: "Windsnelheid", symbol: "v", unit: "m/s", settles: "Of koeling de plek bereikt, of wordt tegengehouden door de vorm ervan." },
      { name: "Binnentemperatuur", symbol: "Ti", unit: "°C", settles: "Via de thermostaat of het gebouwbeheersysteem." },
    ],
    needLabel: "Wat we van u nodig hebben",
    need: [
      "Energie voor koeling, en wanneer de pieken vallen",
      "Verloren uren, gemiste productie of stilgelegd werk op hete dagen",
      "Ziekteverzuim tijdens hittedagen, tegenover een gewone week",
      "Wat uw preventiedienst al registreert",
      "Bezoekersaantallen of terrasomzet, voor horeca en retail",
    ],
    needNote: "Niet alles. Wat u al heeft volstaat om te beginnen.",
    getLabel: "Wat u krijgt",
    get: [
      "Een hitteprofiel van uw site: waar, wanneer en hoeveel",
      "Wat die hitte u kost, opgesplitst per categorie",
      "Een gerangschikte lijst van wat eraan zou veranderen, en hoeveel",
    ],
    getNote: "Van u. Met naam of anoniem in wat we publiceren, zoals u verkiest.",
    statN: "+13%",
    statT: "hogere koellast in stedelijke gebouwen dan in vergelijkbare landelijke, alleen al door het stedelijk hitte-eiland",
    statSrc: "CRC for Low Carbon Living, 2017",
    firsthand:
      "Ongeveer één bedrijf op tien handelt uit overtuiging en één op tien door regelgeving. De andere acht willen eerst het rendement zien.",
    firsthandSrc:
      "Uit onze eigen interviews, 2026 · één gesprek, geen enquête. Lees het als wat we hoorden, niet als een statistiek",
    askTitle: "We zoeken sites om te meten.",
    askBody:
      "De sensoren en de installatie worden nu gebouwd en zijn klaar tegen dat we een partner hebben. Wat we eerst zoeken is de site, en een organisatie die samen met ons naar haar eigen cijfers wil kijken.",
    doors: [
      { n: "A", t: "Ik heb een site die het meten waard is" },
      { n: "B", t: "Ik heb data, modellen of expertise" },
    ],
  },

  adapt: {
    kicker: "03 / Adapt",
    lead: "Een geïntegreerde oplossing voor comfortabele plekken in de gebouwde omgeving.",
    body:
      "Geïntegreerd is een conclusie, geen slag om de arm. Water, groen, schaduw en reflecterende materialen koelen samen meer dan wat elk afzonderlijk doet, en steden en bedrijven leunen meestal op één techniek tegelijk. Dit zijn de richtingen waar we aan werken. Geen ervan is al een product.",
    lanesLabel: "Oplossingsrichtingen die we verkennen",
    lanes: [
      ["schaduw", "beschaduwing", "zonwering", "schaduwdoeken", "luifels", "pergola's", "zonneschermen", "parasols", "*beschutting", "overstekken", "lamellen"],
      ["vegetatie", "groen", "beplanting", "bomen", "boomkruin", "klimplanten", "gevelgroen", "groendaken", "hagen", "*verpozen", "struiken", "parkruimte", "*rust"],
      ["water", "verneveling", "fonteinen", "wateropvang", "buffering", "wadi's", "verdamping", "*verkoeling", "sproeiers", "ondiep water", "vijvers"],
      ["ontharding", "onthardingsprojecten", "waterdoorlatende verharding", "reflecterende materialen", "koele materialen", "koele daken", "lichte oppervlakken", "hoge albedo", "*thermisch comfort", "plantruimte", "wortelvolume", "boombunkers", "substraat", "bodem"],
      ["koelend meubilair", "adaptief meubilair", "zitbanken", "zitgelegenheid", "*ergens kunnen zitten", "ventilatie", "nachtventilatie", "ventilatiecorridors", "schoorsteeneffect", "oriëntatie", "straatcanyons", "tijdelijke constructies", "demonteerbare systemen", "*ergens kunnen blijven", "combinaties"],
    ],
    sameA: { n: "−10 °C", t: "gevoelstemperatuur onder schaduwdoeken over een straat, op de heetste dag" },
    sameB: { n: "−10 °C", t: "gevoelstemperatuur onder bomen, verhoogde plantbakken en verplaatsbaar groen" },
    sameArg: "Hetzelfde cijfer. Het ene kan er volgende zomer staan, het andere zodra de bomen volgroeid zijn.",
    sameSrc: "Leefmilieu Brussel, 2023 · PET, gesimuleerd op de heetste dag",
    comboLabel: "Waarom combinaties, gemeten",
    combo: [
      { n: "1,89 K", t: "gemiddelde daling van de piektemperatuur met één techniek" },
      { n: "2,26 K", t: "met twee of meer gecombineerd" },
      { n: "1,4–5,8 K", t: "water, groen, beschaduwing en reflecterende verharding samen" },
    ],
    comboSrc: "CRC for Low Carbon Living, 2017",
    limitsLabel: "En wat minder doet",
    limitsBody:
      "Klimplanten op een gevel verlagen de gevoelstemperatuur met ongeveer 4 °C. Waterdoorlatende verharding en lage begroeiing doen bij droogte bijna niets, en tot 5 °C wanneer de bodem vochtig is. Dat zeggen we liever nu dan na een meting.",
    limitsSrc: "Leefmilieu Brussel, 2023",
    dateTitle: "Mei 2027.",
    dateBody:
      "Dan willen we een geïntegreerd systeem hebben om aan een partner voor te leggen. Tot dan is dit hoofdstuk een richting en een engagement, geen catalogus.",
  },

  contact: {
    kicker: "04 / Word pilootpartner",
    lead: "We zoeken sites om te meten, en mensen die meer weten dan wij.",
    body:
      "Contact opnemen verplicht u tot niets. De eerste stap is een gesprek over de vraag of uw site past en welke data u al heeft. Gaat het verder, dan krijgt u een diagnose van wat hitte u kost. Gaat het niet verder, dan bent u een uur kwijt.",
    doorsLegend: "Wat zou u meebrengen?",
    doors: [
      { value: "site", label: "Een site die het meten waard is" },
      { value: "data", label: "Data, modellen of expertise" },
      { value: "other", label: "Iets anders" },
    ],
    name: "Naam",
    organisation: "Organisatie",
    role: "Functie",
    email: "E-mail",
    message: "Iets wat we moeten weten",
    optional: "optioneel",
    send: "Versturen",
    sideLabel: "Wat er met uw gegevens gebeurt",
    directLabel: "Of schrijf ons rechtstreeks",
    directNote: "We lezen alles. Een antwoord duurt meestal een paar dagen, geen paar uur.",
    noscript: "Dit formulier werkt ook zonder JavaScript. Loopt er toch iets mis, schrijf dan naar",
    status: {
      sending: "Versturen.",
      ok: "Dank u. Uw bericht is opgeslagen en iemand van het team antwoordt u rechtstreeks.",
      checkFields: "Kijk de aangeduide velden hieronder even na.",
      failed: "Er ging iets mis en er is niets opgeslagen. Schrijf ons gerust rechtstreeks.",
      invalid: "Er ontbraken gegevens. Kijk het formulier na en verstuur het opnieuw.",
      offline:
        "We konden de server niet bereiken, dus er is niets opgeslagen. Controleer uw verbinding of schrijf ons rechtstreeks.",
    },
  },

  foot: {
    creditsLabel: "Organisaties waarmee we tijdens ons onderzoek spraken",
    creditsNote:
      "Vermeld als onderzoekscontacten. Geen van hen is partner in dit werk en geen van hen onderschrijft het.",
    about:
      "Een start-upproject uit de opleiding Sustainable Innovation and Entrepreneurship aan de Antwerp Management School. Onderzoeks- en ontwikkelingsfase.",
    privacy: "Privacy",
  },
};

const dictionaries = { en, nl };

export type Strings = typeof en;

export const t = (lang: Lang): Strings => dictionaries[lang] ?? en;
