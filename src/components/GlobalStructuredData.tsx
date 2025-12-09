import { Helmet } from "react-helmet-async";

const GlobalStructuredData = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "PestControlService"],
    "@id": "https://hygiene2000.com/#organization",
    "name": "Hygiène 2000",
    "url": "https://hygiene2000.com",
    "logo": "https://hygiene2000.com/logo.png",
    "image": "https://hygiene2000.com/images/entreprise.jpg",
    "description": "Expert en dératisation, désinsectisation et désinfection en Île-de-France. Interventions rapides 24h/24, 7j/7.",
    "priceRange": "€€",
    "telephone": "+33 7 82 29 67 54",
    "email": "hygiène2000jl2n@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "15 Rue de Paris",
      "addressLocality": "Charenton-le-Pont",
      "addressRegion": "Île-de-France",
      "postalCode": "94220",
      "addressCountry": "FR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "48.8229",
      "longitude": "2.4139"
    },
    "areaServed": [
      { "@type": "City", "name": "Paris" },
      { "@type": "AdministrativeArea", "name": "Hauts-de-Seine" },
      { "@type": "AdministrativeArea", "name": "Seine-Saint-Denis" },
      { "@type": "AdministrativeArea", "name": "Val-de-Marne" },
      { "@type": "AdministrativeArea", "name": "Essonne" },
      { "@type": "AdministrativeArea", "name": "Yvelines" },
      { "@type": "AdministrativeArea", "name": "Val-d'Oise" },
      { "@type": "AdministrativeArea", "name": "Seine-et-Marne" },
      { "@type": "AdministrativeArea", "name": "Oise" }
    ],
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    },
    "sameAs": [
      "https://www.facebook.com/hygiene2000",
      "https://www.instagram.com/hygiene2000"
    ]
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default GlobalStructuredData;
