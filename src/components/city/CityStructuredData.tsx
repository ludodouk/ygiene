import { Helmet } from "react-helmet-async";
import { CityData } from "@/data/cities-data";

interface CityStructuredDataProps {
  city: CityData;
}

const CityStructuredData = ({ city }: CityStructuredDataProps) => {
  const baseUrl = "https://hygiene2000.com";
  const cityUrl = `${baseUrl}/zone-intervention/${city.departmentSlug}/${city.slug}`;

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    name: `Hygiène 2000 — Dératisation ${city.name}`,
    description: `Expert en dératisation, désinsectisation et désinfection à ${city.name} (${city.departmentCode}). Intervention rapide 24h/24. Devis gratuit. Agrée HACCP. +30 ans d'expérience.`,
    url: cityUrl,
    telephone: "+33782296754",
    email: "contact@hygiene2000.com",
    image: `${baseUrl}/logo.png`,
    priceRange: "Sur devis",
    currenciesAccepted: "EUR",
    paymentAccepted: "Espèces, Carte bancaire, Virement, Chèque",
    address: {
      "@type": "PostalAddress",
      streetAddress: "15 Rue de Paris",
      addressLocality: "Charenton-le-Pont",
      postalCode: "94220",
      addressCountry: "FR",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: {
      "@type": "City",
      name: city.name,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: city.department,
      },
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: city.latitude,
      longitude: city.longitude,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "16",
      bestRating: "5",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Services anti-nuisibles à ${city.name}`,
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: `Dératisation à ${city.name}`,
            description: `Élimination professionnelle de rats, souris et rongeurs à ${city.name} (${city.departmentCode}).`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: `Désinsectisation à ${city.name}`,
            description: `Traitement punaises de lit, cafards, blattes, fourmis à ${city.name} (${city.departmentCode}).`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: `Désinfection à ${city.name}`,
            description: `Désinfection et assainissement de locaux à ${city.name} (${city.departmentCode}).`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: `Dépigeonnisation à ${city.name}`,
            description: `Solutions anti-pigeons professionnelles à ${city.name} (${city.departmentCode}).`,
          },
        },
      ],
    },
    knowsAbout: [
      "Dératisation",
      "Désinsectisation",
      "Désinfection",
      "Punaises de lit",
      "Cafards",
      "HACCP",
      "Traitement anti-nuisibles",
      city.name,
    ],
    slogan: "Expert anti-nuisibles en Île-de-France depuis +30 ans",
    foundingDate: "1995",
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      minValue: 5,
    },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: city.faqQuestions.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Zone d'intervention",
        item: `${baseUrl}/zone-intervention`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${city.department} (${city.departmentCode})`,
        item: `${baseUrl}/zone-intervention/${city.departmentSlug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: city.name,
        item: cityUrl,
      },
    ],
  };

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Pest Control",
    provider: {
      "@type": "LocalBusiness",
      name: "Hygiène 2000",
    },
    areaServed: {
      "@type": "City",
      name: city.name,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Dératisation et désinsectisation à ${city.name}`,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
      description: "Devis gratuit — Déplacement gratuit",
    },
  };

  return (
    <Helmet>
      <title>{city.metaTitle}</title>
      <meta name="description" content={city.metaDescription} />
      <link rel="canonical" href={cityUrl} />
      <meta property="og:title" content={city.metaTitle} />
      <meta property="og:description" content={city.metaDescription} />
      <meta property="og:url" content={cityUrl} />
      <meta property="og:type" content="website" />
      <script type="application/ld+json">{JSON.stringify(localBusiness)}</script>
      <script type="application/ld+json">{JSON.stringify(faqPage)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbList)}</script>
      <script type="application/ld+json">{JSON.stringify(service)}</script>
    </Helmet>
  );
};

export default CityStructuredData;
