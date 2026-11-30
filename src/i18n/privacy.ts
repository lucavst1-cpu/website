/**
 * The privacy notice, in both languages.
 *
 * Written plainly rather than in legal register, because the people reading it are
 * professionals deciding whether to trust the team with their contact details, and a
 * wall of boilerplate answers that question badly.
 *
 * Drafted by a developer, not a lawyer. It follows the GDPR requirements set out in
 * D28, but it needs review before launch.
 */

import type { Lang } from "./index";

export interface PrivacySection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  after?: string;
}

export interface PrivacyCopy {
  title: string;
  metaDescription: string;
  updated: string;
  back: string;
  draftBanner: string;
  intro: string;
  sections: PrivacySection[];
}

const en: PrivacyCopy = {
  title: "Privacy notice",
  metaDescription:
    "What Cool Down does with the details you send through the contact form, how long they are kept, and how to have them removed.",
  updated: "Last updated",
  back: "Back to the site",
  draftBanner:
    "This notice is a draft. It is not yet complete and has not been reviewed. Do not rely on it, and do not publish the site until it is finished.",
  intro:
    "This covers one thing: the details you send us through the contact form. There is nothing else to cover, because this site sets no cookies, runs no tracking scripts, loads no third-party fonts or embeds, and our visitor statistics are anonymous and cannot identify you.",
  sections: [
    {
      heading: "Who holds your data",
      paragraphs: [
        "{controllers}, working together as the Cool Down project, are joint controllers of the data you submit. We are a start-up project from the Sustainable Innovation and Entrepreneurship course at Antwerp Management School. We are not a registered company.",
        "For anything about your data, write to {email}. We have an arrangement between the three of us setting out who answers your requests, and you can ask us for the substance of it.",
        "If the project becomes a registered company, responsibility for this data transfers to that company and we will update this notice and say so here.",
      ],
    },
    {
      heading: "What we collect",
      paragraphs: ["Only what you type into the contact form:"],
      list: [
        "Your name",
        "Your organisation",
        "Your role, if you give one",
        "Your email address",
        "Which kind of partnership you are interested in",
        "Your message, if you write one",
      ],
      after:
        "We do not collect your IP address, your browser details, or any identifier that would let us recognise you elsewhere. We store the exact wording of the consent you agreed to, so that what you agreed to is a matter of record rather than of memory.",
    },
    {
      heading: "Why we collect it",
      paragraphs: [
        "One purpose: to reply to you about a possible pilot partnership.",
        "We do not use your details for marketing, we do not add you to a mailing list, and we do not build a profile of you. If we ever want to use them for something else, we will ask you first.",
      ],
    },
    {
      heading: "Our legal basis",
      paragraphs: [
        "Your consent, given by ticking the box on the form, under Article 6(1)(a) of the GDPR.",
        "You can withdraw it at any time by writing to {email}, and withdrawing it is as easy as giving it was. Withdrawing does not affect anything we did lawfully before you withdrew.",
      ],
    },
    {
      heading: "How long we keep it",
      paragraphs: [
        "{retention} months from your submission, after which it is deleted automatically. If you ask us to delete it sooner, we will.",
      ],
    },
    {
      heading: "Where it is stored, and who else can see it",
      paragraphs: [
        "Your submission is stored in a database hosted by Cloudflare in the European Union, under Cloudflare's standard data processing agreement. A copy is sent to our shared team inbox through Brevo, which is based in France.",
        "Both act on our instructions and for no other purpose. Nobody else has access. We do not share, sell, rent or publish your details.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: ["Under the GDPR you can ask us to:"],
      list: [
        "Show you the data we hold about you",
        "Correct it if it is wrong",
        "Delete it",
        "Restrict what we do with it",
        "Stop processing it",
        "Give you a copy in a portable format",
      ],
      after:
        "Write to {email} and we will answer within one month. You do not have to give a reason.",
    },
    {
      heading: "If you are not satisfied",
      paragraphs: [
        "You can complain to the Belgian Data Protection Authority, the {dpa}, at {dpaSite}.",
      ],
    },
    {
      heading: "Security",
      paragraphs: [
        "The form is submitted over HTTPS. The stored data sits behind access control and only the three of us can read it. The form is protected against automated abuse by Cloudflare Turnstile, which does not track you or profile your behaviour.",
      ],
    },
    {
      heading: "Changes to this notice",
      paragraphs: [
        "If we change it we update the date below. Anything material will be made visible on the site rather than changed quietly.",
      ],
    },
  ],
};

const nl: PrivacyCopy = {
  title: "Privacyverklaring",
  metaDescription:
    "Wat Cool Down doet met de gegevens die u via het contactformulier verstuurt, hoelang ze bewaard blijven en hoe u ze laat verwijderen.",
  updated: "Laatst bijgewerkt",
  back: "Terug naar de site",
  draftBanner:
    "Deze verklaring is een ontwerp. Ze is nog niet volledig en nog niet nagekeken. Vertrouw er niet op en publiceer de site niet voor ze af is.",
  intro:
    "Dit gaat over één ding: de gegevens die u ons via het contactformulier bezorgt. Meer is er niet, want deze site plaatst geen cookies, gebruikt geen trackingscripts, laadt geen lettertypes of insluitingen van derden, en onze bezoekersstatistieken zijn anoniem en kunnen u niet identificeren.",
  sections: [
    {
      heading: "Wie uw gegevens bijhoudt",
      paragraphs: [
        "{controllers}, samen het project Cool Down, zijn gezamenlijke verwerkingsverantwoordelijken voor de gegevens die u doorgeeft. We zijn een start-upproject uit de opleiding Sustainable Innovation and Entrepreneurship aan de Antwerp Management School. We zijn geen geregistreerde vennootschap.",
        "Voor alles wat met uw gegevens te maken heeft, schrijf naar {email}. We hebben onderling een afspraak over wie uw vragen beantwoordt, en u mag ons de inhoud daarvan vragen.",
        "Wordt het project een geregistreerde vennootschap, dan gaat de verantwoordelijkheid over naar die vennootschap. We passen deze verklaring dan aan en vermelden dat hier.",
      ],
    },
    {
      heading: "Wat we verzamelen",
      paragraphs: ["Alleen wat u in het contactformulier invult:"],
      list: [
        "Uw naam",
        "Uw organisatie",
        "Uw functie, als u die invult",
        "Uw e-mailadres",
        "Welk soort partnerschap u interesseert",
        "Uw bericht, als u er een schrijft",
      ],
      after:
        "We verzamelen uw IP-adres niet, uw browsergegevens niet, en geen enkele identificator waarmee we u elders zouden herkennen. We bewaren wel de exacte tekst van de toestemming die u gaf, zodat vastligt waarmee u akkoord ging.",
    },
    {
      heading: "Waarom we ze verzamelen",
      paragraphs: [
        "Eén doel: u antwoorden over een mogelijk pilootpartnerschap.",
        "We gebruiken uw gegevens niet voor marketing, zetten u niet op een mailinglijst en bouwen geen profiel van u op. Willen we ze ooit voor iets anders gebruiken, dan vragen we het u eerst.",
      ],
    },
    {
      heading: "Onze rechtsgrond",
      paragraphs: [
        "Uw toestemming, gegeven door het vakje op het formulier aan te vinken, op grond van artikel 6, lid 1, a) AVG.",
        "U kunt die altijd intrekken via {email}, en intrekken is even eenvoudig als geven. Een intrekking verandert niets aan wat we daarvoor rechtmatig deden.",
      ],
    },
    {
      heading: "Hoelang we ze bewaren",
      paragraphs: [
        "{retention} maanden na uw bericht, daarna worden ze automatisch verwijderd. Vraagt u ons eerder te wissen, dan doen we dat.",
      ],
    },
    {
      heading: "Waar ze staan, en wie ze verder kan zien",
      paragraphs: [
        "Uw bericht wordt bewaard in een databank bij Cloudflare in de Europese Unie, onder de standaard verwerkersovereenkomst van Cloudflare. Een kopie gaat naar onze gedeelde teaminbox via Brevo, dat in Frankrijk gevestigd is.",
        "Beide handelen in onze opdracht en voor geen ander doel. Niemand anders heeft toegang. We delen, verkopen, verhuren of publiceren uw gegevens niet.",
      ],
    },
    {
      heading: "Uw rechten",
      paragraphs: ["Op grond van de AVG kunt u ons vragen om:"],
      list: [
        "U te tonen welke gegevens we van u hebben",
        "Ze te verbeteren als ze fout zijn",
        "Ze te wissen",
        "Te beperken wat we ermee doen",
        "De verwerking stop te zetten",
        "U een kopie te bezorgen in een overdraagbaar formaat",
      ],
      after:
        "Schrijf naar {email} en we antwoorden binnen een maand. U hoeft geen reden op te geven.",
    },
    {
      heading: "Bent u niet tevreden",
      paragraphs: [
        "Dan kunt u klacht indienen bij de Belgische Gegevensbeschermingsautoriteit, de {dpa}, via {dpaSite}.",
      ],
    },
    {
      heading: "Beveiliging",
      paragraphs: [
        "Het formulier wordt via HTTPS verstuurd. De bewaarde gegevens zitten achter toegangscontrole en alleen wij drieën kunnen ze lezen. Het formulier is beschermd tegen geautomatiseerd misbruik met Cloudflare Turnstile, dat u niet volgt en geen profiel van u opbouwt.",
      ],
    },
    {
      heading: "Wijzigingen aan deze verklaring",
      paragraphs: [
        "Wijzigen we ze, dan passen we de datum hieronder aan. Wat inhoudelijk verandert, maken we zichtbaar op de site in plaats van het stil aan te passen.",
      ],
    },
  ],
};

const copies: Record<Lang, PrivacyCopy> = { en, nl };

export const privacyCopy = (lang: Lang): PrivacyCopy => copies[lang] ?? en;
