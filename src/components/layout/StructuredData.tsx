export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Shumanya Properties",
    image: "https://shumanyaproperties.com/og-image.jpg",
    url: "https://shumanyaproperties.com",
    telephone: "+919990098346",
    email: "info@shumanyaproperties.com",
    description:
      "Premium real estate services in Greater Noida. Residential and commercial properties near Jewar Airport.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Greater Noida",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.4744,
      longitude: 77.504,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    foundingDate: "2015",
    areaServed: ["Greater Noida", "Noida", "Delhi NCR", "Yamuna Expressway"],
    priceRange: "₹15L - ₹5Cr+",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "250",
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
