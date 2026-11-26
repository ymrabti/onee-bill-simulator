/**
 * Central SEO configuration. Everything that ends up in <head>, the sitemap,
 * robots.txt or JSON-LD is derived from here so the canonical URL, titles and
 * keywords stay consistent across the app.
 */

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://onee-bill-simulator.pages.dev";
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");
export const BASE_PATH = rawBasePath.replace(/\/+$/, "");

/**
 * Builds an absolute URL for the current deployment, including the base path
 * used by GitHub Pages. `siteUrl("/")` is also the canonical home URL.
 */
export function siteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const withBasePath =
    BASE_PATH && !SITE_URL.endsWith(BASE_PATH) ? `${BASE_PATH}${normalized}` : normalized;
  return `${SITE_URL}${withBasePath}`;
}

export const SITE_NAME = "Simulateur Facture ONEE Maroc";
export const SITE_TITLE = "Simulateur Facture Eau & Électricité Maroc (ONEE)";
export const SITE_SHORT_TITLE = "Simulateur Facture ONEE";

export const SITE_DESCRIPTION =
  "Calculez gratuitement votre facture d'eau et d'électricité au Maroc (ONEE) : tarifs par tranches, assainissement, TPPAN, TVA et droit de timbre. Simulation instantanée en dirhams.";

export const SITE_KEYWORDS = [
  "simulateur facture ONEE",
  "calcul facture électricité Maroc",
  "calcul facture eau Maroc",
  "facture ONEE Maroc",
  "tarif électricité Maroc 2026",
  "tranches électricité ONEE",
  "simulateur consommation kWh Maroc",
  "facture eau potable Maroc",
  "assainissement liquide Maroc",
  "TPPAN taxe audiovisuelle",
  "combien coûte 150 kWh Maroc",
  "نظام الأشطر",
  "فاتورة الماء والكهرباء المغرب",
  "حاسبة فاتورة الكهرباء",
  "المكتب الوطني للكهرباء والماء الصالح للشرب",
];

export const TARGET_CITIES = [
  "Casablanca",
  "Rabat",
  "Marrakech",
  "Fès",
  "Tanger",
  "Agadir",
  "Meknès",
  "Oujda",
  "Kénitra",
  "Tétouan",
  "Salé",
  "Safi",
];

export const OG_IMAGE = {
  path: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Simulateur de facture ONEE : eau et électricité au Maroc",
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Comment calculer ma facture d'électricité ONEE au Maroc ?",
    answer:
      "Saisissez votre consommation mensuelle en kWh dans le simulateur. Jusqu'à 150 kWh, la facturation est progressive (0–100 kWh puis 101–150 kWh). Au-delà de 150 kWh, le tarif sélectif de la tranche atteinte s'applique à la consommation. S'ajoutent ensuite la redevance fixe, la TPPAN, la TVA à 18 % et le droit de timbre de 0,25 DH.",
  },
  {
    question: "Comment est calculée la facture d'eau potable au Maroc ?",
    answer:
      "Jusqu'à 12 m³ par mois, le calcul est progressif : 0–6 m³ au tarif social puis 7–12 m³ à la deuxième tranche. Au-delà de 12 m³, le tarif sélectif de la tranche correspondante s'applique. La redevance d'assainissement liquide, la redevance fixe, la TVA à 7 % et le droit de timbre sont ensuite ajoutés au total.",
  },
  {
    question: "Qu'est-ce que le système des tranches (نظام الأشطر) ?",
    answer:
      "C'est le mode de tarification de l'ONEE : plus la consommation augmente, plus le prix du kWh ou du m³ grimpe. Ce simulateur de facture ONEE détaille chaque tranche (نظام الأشطر) pour vous aider à comprendre, comparer et réduire vos factures d'eau et d'électricité.",
  },
  {
    question: "Qu'est-ce que la TPPAN sur ma facture d'électricité ?",
    answer:
      "La TPPAN (taxe de promotion du paysage audiovisuel national) est prélevée avec la facture d'électricité. Dans ce simulateur, elle apparaît à partir de 200 kWh : 15 DH jusqu'à 300 kWh, 30 DH jusqu'à 500 kWh, puis 50 DH au-delà.",
  },
  {
    question: "Le simulateur de facture ONEE est-il gratuit ?",
    answer:
      "Oui, l'outil est gratuit et sans inscription. C'est un estimateur indépendant basé sur les barèmes publiés : il n'est pas affilié à l'ONEE et ne remplace pas votre facture officielle. Les montants sont des estimations exprimées en dirhams marocains (MAD).",
  },
  {
    question: "Pourquoi ma facture d'eau ou d'électricité augmente-t-elle ?",
    answer:
      "Le passage à une tranche supérieure (tarif sélectif), la redevance d'assainissement, la TPPAN ou la TVA expliquent souvent la différence. Comparez deux consommations dans le simulateur pour visualiser l'impact exact de chaque tranche en dirhams.",
  },
];

export function buildJsonLd() {
  const homeUrl = siteUrl("/");
  const organizationId = `${homeUrl}#organization`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${homeUrl}#website`,
        url: homeUrl,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: ["fr-MA", "ar-MA"],
        publisher: { "@id": organizationId },
      },
      {
        "@type": "Organization",
        "@id": organizationId,
        name: SITE_NAME,
        url: homeUrl,
        description:
          "Simulateur indépendant de factures d'eau et d'électricité au Maroc basé sur les barèmes ONEE.",
        areaServed: { "@type": "Country", name: "Maroc" },
      },
      {
        "@type": "WebApplication",
        name: SITE_TITLE,
        url: homeUrl,
        description: SITE_DESCRIPTION,
        applicationCategory: "FinanceApplication",
        applicationSubCategory: "Calculatrice de facture d'eau et d'électricité",
        operatingSystem: "Tout navigateur web",
        browserRequirements: "JavaScript",
        isAccessibleForFree: true,
        inLanguage: ["fr-MA", "ar-MA"],
        areaServed: { "@type": "Country", name: "Maroc" },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "MAD",
        },
        featureList: [
          "Calcul de la facture d'électricité ONEE par tranches progressives et sélectives",
          "Calcul de la facture d'eau potable avec redevance d'assainissement",
          "Détail par tranche (نظام الأشطر) en kWh et en m³",
          "Estimation de la TPPAN, de la TVA et du droit de timbre",
          "Modèle de facture ONEE bilingue imprimable",
        ],
        about: {
          "@type": "Organization",
          name: "ONEE — Office National de l'Électricité et de l'Eau Potable",
        },
        publisher: { "@id": organizationId },
      },
      {
        "@type": "FAQPage",
        "@id": `${homeUrl}#faq`,
        inLanguage: "fr-MA",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}
