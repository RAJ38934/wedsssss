import { PrismaClient, PropertyStatus, PropertyCategory, UserRole, LeadSource, LeadStatus, TestimonialRating } from "@prisma/client"
import * as bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("Seeding database...")

  const adminPassword = await bcrypt.hash("admin123", 12)
  const admin = await prisma.user.upsert({
    where: { email: "admin@shumanyaproperties.com" },
    update: {},
    create: {
      email: "admin@shumanyaproperties.com",
      name: "Admin",
      phone: "+919990098346",
      role: UserRole.ADMIN,
      passwordHash: adminPassword,
    },
  })

  const agent = await prisma.user.upsert({
    where: { email: "agent@shumanyaproperties.com" },
    update: {},
    create: {
      email: "agent@shumanyaproperties.com",
      name: "Rajesh Kumar",
      phone: "+919990098347",
      role: UserRole.AGENT,
      passwordHash: await bcrypt.hash("agent123", 12),
    },
  })

  const properties = [
    {
      title: "Luxury 3BHK Apartment in Tech Zone 4",
      slug: "luxury-3bhk-apartment-tech-zone-4",
      description: `Experience unparalleled luxury living in the heart of Greater Noida's most sought-after Tech Zone 4. This premium 3BHK apartment offers spacious rooms with modern finishes, panoramic views, and world-class amenities.

The apartment features a modern open-plan living and dining area, a fully modular kitchen with premium fittings, and bedrooms with attached bathrooms and ample wardrobe space. The master bedroom includes a walk-in closet and an en-suite bathroom with premium fixtures.

Located in a gated community with 24/7 security, the property offers residents access to a clubhouse, swimming pool, fully equipped gymnasium, landscaped gardens, children's play area, and dedicated parking.`,
      shortDescription: "Premium 3BHK apartment in Tech Zone 4 with modern amenities and great connectivity.",
      price: 8500000,
      originalPrice: 9500000,
      status: PropertyStatus.READY_TO_MOVE,
      category: PropertyCategory.RESIDENTIAL_APARTMENT,
      bedrooms: 3,
      bathrooms: 3,
      balconies: 2,
      totalArea: 1450,
      carpetArea: 1150,
      superBuiltupArea: 1450,
      possessionDate: new Date("2025-03-01"),
      reraNumber: "UPRERAPRJ123456",
      address: "Tech Zone 4, Greater Noida West, Uttar Pradesh 201306",
      locality: "Tech Zone 4",
      pincode: "201306",
      latitude: 28.4964,
      longitude: 77.5364,
      amenities: JSON.stringify(["Clubhouse", "Swimming Pool", "Gymnasium", "Landscaped Garden", "Children's Play Area", "24/7 Security", "Power Backup", "Car Parking", "Lift", "CCTV"]),
      images: JSON.stringify(["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80", "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80", "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&q=80"]),
      nearbyPlaces: JSON.stringify({ "Metro Station": "2.5 km", "Shopping Mall": "1 km", "Hospital": "3 km", "School": "1.5 km", "Airport": "15 km" }),
      featured: true,
      published: true,
      metaTitle: "Luxury 3BHK Apartment in Tech Zone 4 Greater Noida",
      metaDescription: "Premium 3BHK apartment in Tech Zone 4, Greater Noida. Ready to move, 1450 sq.ft., modern amenities. ₹85 Lakhs.",
    },
    {
      title: "4BHK Premium Villa in Yamuna Expressway",
      slug: "4bhk-premium-villa-yamuna-expressway",
      description: `A stunning 4BHK independent villa located along the prestigious Yamuna Expressway corridor. This property offers the perfect blend of luxury, comfort, and privacy with a contemporary architectural design.

Spread across a generous plot, the villa features four spacious bedrooms with attached bathrooms, a grand living room with high ceilings, a modern kitchen with premium appliances, and a beautiful garden. The property also includes a private terrace, car parking for two vehicles, and servant quarters.

The villa is part of a small exclusive community with minimal maintenance charges, offering residents privacy and tranquility while being well-connected to major commercial hubs and the upcoming Jewar International Airport.`,
      shortDescription: "Independent 4BHK villa on Yamuna Expressway with garden, terrace & modern design.",
      price: 18500000,
      originalPrice: null,
      status: PropertyStatus.UNDER_CONSTRUCTION,
      category: PropertyCategory.RESIDENTIAL_VILLA,
      bedrooms: 4,
      bathrooms: 4,
      balconies: 2,
      totalArea: 2800,
      carpetArea: 2200,
      superBuiltupArea: 2800,
      possessionDate: new Date("2026-12-01"),
      reraNumber: "UPRERAPRJ789012",
      address: "Yamuna Expressway, Sector 22, Greater Noida, Uttar Pradesh 201310",
      locality: "Yamuna Expressway",
      pincode: "201310",
      latitude: 28.4582,
      longitude: 77.5028,
      amenities: JSON.stringify(["Garden", "Terrace", "Car Parking", "Servant Quarter", "Modular Kitchen", "Premium Flooring", "High Ceilings", "Security System"]),
      images: JSON.stringify(["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"]),
      nearbyPlaces: JSON.stringify({ "Airport": "8 km", "Expressway Entry": "0.5 km", "Hospital": "5 km", "School": "3 km" }),
      featured: true,
      published: true,
      metaTitle: "4BHK Premium Villa on Yamuna Expressway Greater Noida",
      metaDescription: "Luxury 4BHK villa on Yamuna Expressway, Greater Noida. 2800 sq.ft., garden, terrace. ₹1.85 Cr. Near Jewar Airport.",
    },
    {
      title: "Commercial Shop in Sector 10 Near Airport",
      slug: "commercial-shop-sector-10-near-airport",
      description: `Prime commercial shop located in Sector 10, the high-growth corridor near Jewar International Airport. This property offers an excellent opportunity for retail business or investment with significant appreciation potential.

The shop features a modern facade with large glass frontage, adequate width for maximum visibility, mezzanine floor for storage or office space, and dedicated parking. The property is part of a well-developed commercial complex with high foot traffic and excellent connectivity.

With the Jewar Airport set to open in June 2026, this area is expected to see explosive growth in property values and commercial activity. Early investors stand to gain significant returns.`,
      shortDescription: "Prime commercial shop in Sector 10 near Jewar Airport. High foot traffic area.",
      price: 4500000,
      originalPrice: null,
      status: PropertyStatus.NEW_LAUNCH,
      category: PropertyCategory.COMMERCIAL_SHOP,
      bedrooms: null,
      bathrooms: 1,
      balconies: null,
      totalArea: 450,
      carpetArea: 380,
      superBuiltupArea: 450,
      possessionDate: new Date("2027-06-01"),
      reraNumber: "UPRERAPRJ345678",
      address: "Sector 10, Greater Noida, Uttar Pradesh 201310",
      locality: "Sector 10",
      pincode: "201310",
      latitude: 28.4745,
      longitude: 77.5159,
      amenities: JSON.stringify(["Glass Frontage", "Mezzanine Floor", "Parking", "Power Backup", "24/7 Access", "CCTV"]),
      images: JSON.stringify(["https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80", "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&q=80"]),
      nearbyPlaces: JSON.stringify({ "Airport": "2 km", "Metro Station": "1 km", "Highway": "0.5 km" }),
      featured: true,
      published: true,
      metaTitle: "Commercial Shop in Sector 10 Near Jewar Airport",
      metaDescription: "Commercial shop in Sector 10 near Jewar Airport. 450 sq.ft., prime location. ₹45 Lakhs. High ROI potential.",
    },
    {
      title: "Affordable 2BHK Apartment in Knowledge Park",
      slug: "affordable-2bhk-apartment-knowledge-park",
      description: `An excellent opportunity for first-time homebuyers and young professionals. This well-designed 2BHK apartment in Knowledge Park offers modern living at an affordable price point without compromising on quality.

The apartment features two bedrooms with good ventilation, a comfortable living room, a functional kitchen with granite countertops, and a balcony with city views. The building offers basic amenities including lift, power backup, and security.

Knowledge Park is a well-established residential area with excellent social infrastructure including schools, hospitals, markets, and recreational facilities within walking distance. The area is well-connected by road and public transport.`,
      shortDescription: "Affordable 2BHK apartment in Knowledge Park. Perfect for first-time buyers.",
      price: 3500000,
      originalPrice: 4000000,
      status: PropertyStatus.READY_TO_MOVE,
      category: PropertyCategory.RESIDENTIAL_APARTMENT,
      bedrooms: 2,
      bathrooms: 2,
      balconies: 1,
      totalArea: 850,
      carpetArea: 680,
      superBuiltupArea: 850,
      possessionDate: new Date("2024-06-01"),
      reraNumber: "UPRERAPRJ901234",
      address: "Knowledge Park 5, Greater Noida, Uttar Pradesh 201310",
      locality: "Knowledge Park 5",
      pincode: "201310",
      latitude: 28.4712,
      longitude: 77.5198,
      amenities: JSON.stringify(["Lift", "Power Backup", "Security", "Parking", "Water Supply"]),
      images: JSON.stringify(["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80", "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80"]),
      nearbyPlaces: JSON.stringify({ "Metro Station": "1 km", "Hospital": "2 km", "School": "0.5 km", "Market": "0.5 km" }),
      featured: false,
      published: true,
      metaTitle: "Affordable 2BHK Apartment in Knowledge Park Greater Noida",
      metaDescription: "Budget-friendly 2BHK apartment in Knowledge Park, Greater Noida. 850 sq.ft., ready to move. ₹35 Lakhs.",
    },
    {
      title: "Residential Plot in Sector 12 (Jewar Airport Zone)",
      slug: "residential-plot-sector-12-jewar-airport",
      description: `Invest in a prime residential plot in Sector 12, located in the immediate vicinity of the Jewar International Airport. This is a rare opportunity to own land in one of the fastest-appreciating areas of Greater Noida.

The plot is part of a well-developed residential sector with wide roads, underground utilities, and green belts. The area is witnessing rapid development with several residential projects coming up in the vicinity.

With the airport becoming operational in June 2026, land prices in this zone are expected to appreciate by 35-45% in the next 2-3 years. This makes it an ideal investment for long-term capital appreciation or building your dream home.`,
      shortDescription: "Prime residential plot near Jewar Airport in Sector 12. Great investment potential.",
      price: 2800000,
      originalPrice: null,
      status: PropertyStatus.PRE_LAUNCH,
      category: PropertyCategory.RESIDENTIAL_PLOT,
      bedrooms: null,
      bathrooms: null,
      balconies: null,
      totalArea: 1200,
      carpetArea: null,
      superBuiltupArea: null,
      possessionDate: new Date("2026-06-01"),
      reraNumber: null,
      address: "Sector 12, Jewar, Greater Noida, Uttar Pradesh 201310",
      locality: "Sector 12, Jewar",
      pincode: "201310",
      latitude: 28.4385,
      longitude: 77.4862,
      amenities: JSON.stringify(["Wide Roads", "Underground Utilities", "Green Belt", "Street Lighting", "Drainage System"]),
      images: JSON.stringify(["https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80"]),
      nearbyPlaces: JSON.stringify({ "Airport": "1 km", "Expressway": "2 km", "School": "3 km" }),
      featured: false,
      published: true,
      metaTitle: "Residential Plot in Sector 12 Near Jewar Airport Greater Noida",
      metaDescription: "Residential plot in Sector 12 near Jewar Airport. 1200 sq.ft., ₹28 Lakhs. Expected 35-45% appreciation.",
    },
  ]

  for (const property of properties) {
    await prisma.property.upsert({
      where: { slug: property.slug },
      update: {},
      create: { ...property, userId: admin.id },
    })
  }

  const blogs = [
    {
      title: "Jewar International Airport: Transforming Greater Noida Real Estate",
      slug: "jewar-international-airport-transforming-greater-noida-real-estate",
      excerpt: "The upcoming Jewar International Airport is set to revolutionize the real estate landscape of Greater Noida. Discover how this mega-project is driving property values and creating unprecedented investment opportunities.",
      content: `# Jewar International Airport: Transforming Greater Noida Real Estate

The Jewar International Airport, also known as Noida International Airport, is not just an infrastructure project — it's a catalyst that is reshaping the entire real estate dynamics of Greater Noida and the surrounding regions.

## The Scale of the Project

Spread across 5,000+ hectares, the Jewar Airport is being developed with an investment of over ₹29,000 crore. Once operational, it will be one of the largest airports in Asia, with a planned capacity of 70 million passengers per annum by 2040.

## Impact on Property Values

Historically, regions around major airports have seen property appreciation of 30-50% during the development phase and continued growth post-operation. Areas near the Delhi Airport, for instance, saw property values multiply 5-10 times over two decades.

### Areas Poised for Maximum Growth

- **Sector 10 (Near Airport Zone):** Expected appreciation of 30-40%
- **Yamuna Expressway Corridor:** 25-35% appreciation projected
- **Tech Zone 4:** Premium residential demand driving 20-30% growth
- **Sector 12 (Jewar):** 35-45% growth as the immediate airport zone

## Infrastructure Development

The airport is not coming alone. The development plan includes:
- Metro connectivity from Delhi to Jewar
- Widening of the Yamuna Expressway
- Development of industrial corridors
- New residential and commercial zones
- Hospitality and entertainment districts

## Conclusion

The Jewar Airport is a once-in-a-generation opportunity for real estate investment in Greater Noida.`,
      coverImage: "https://images.unsplash.com/photo-1542296332-2e4473faf563?w=800&q=80",
      category: "Market Insights",
      tags: JSON.stringify(["Jewar Airport", "Investment", "Greater Noida", "Infrastructure"]),
      published: true,
      featured: true,
      readTime: 5,
      metaTitle: "Jewar Airport Impact on Greater Noida Real Estate | Shumanya Properties",
      metaDescription: "How Jewar International Airport is transforming Greater Noida real estate.",
    },
    {
      title: "Top 5 Reasons to Invest in Greater Noida Real Estate in 2026",
      slug: "top-5-reasons-invest-greater-noida-real-estate-2026",
      excerpt: "Greater Noida is emerging as India's most promising real estate market. Here are the top 5 reasons why 2026 is the perfect time to invest.",
      content: `# Top 5 Reasons to Invest in Greater Noida Real Estate in 2026

## 1. Jewar Airport Opening
The much-awaited Jewar International Airport is scheduled to open on June 15, 2026.

## 2. Affordability Advantage
Property prices in Greater Noida are still 40-60% lower than Delhi, Gurugram, and Noida.

## 3. Excellent Connectivity
The Yamuna Expressway, DND Flyway, and upcoming metro ensure seamless connectivity.

## 4. Industrial and IT Growth
Corporate parks and SEZs are driving employment and housing demand.

## 5. Regulatory Compliance
RERA registration and clear titles ensure investor protection.`,
      coverImage: "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=800&q=80",
      category: "Investment Guide",
      tags: JSON.stringify(["Investment", "Greater Noida", "2026", "Real Estate Tips"]),
      published: true,
      featured: true,
      readTime: 4,
      metaTitle: "Top 5 Reasons to Invest in Greater Noida Real Estate 2026",
      metaDescription: "Discover why 2026 is the perfect time to invest in Greater Noida real estate.",
    },
    {
      title: "A Complete Guide to RERA for Homebuyers",
      slug: "complete-guide-rera-homebuyers",
      excerpt: "Understanding RERA is crucial for every homebuyer. Learn how RERA protects your investment.",
      content: `# A Complete Guide to RERA for Homebuyers

## What is RERA?
RERA is a regulatory act established to protect homebuyers and promote transparency.

## Why RERA Matters
1. Project Transparency
2. Timely Possession
3. Quality Assurance
4. Escrow Account

## How to Verify RERA Registration
Check on the UP RERA website by entering the registration number.`,
      coverImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
      category: "Home Buying Guide",
      tags: JSON.stringify(["RERA", "Home Buying", "Legal", "Real Estate Guide"]),
      published: true,
      featured: false,
      readTime: 6,
      metaTitle: "Complete Guide to RERA for Homebuyers | Shumanya Properties",
      metaDescription: "Everything you need to know about RERA.",
    },
    {
      title: "NRI Guide: Investing in Indian Real Estate from Abroad",
      slug: "nri-guide-investing-indian-real-estate-abroad",
      excerpt: "A comprehensive guide for NRIs looking to invest in Indian real estate.",
      content: `# NRI Guide: Investing in Indian Real Estate from Abroad

## Legal Framework
NRIs can freely invest in residential and commercial properties under FEMA.

## Financing Options
Many Indian banks offer home loans to NRIs up to 80% of property value.

## Tax Implications
- 20% TDS on sale before 2 years
- 20% LTCG with indexation after 2 years
- Rental income taxed at slab rates

## Choosing the Right Property
Properties near airports, gated communities, with rental yield potential.`,
      coverImage: "https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?w=800&q=80",
      category: "NRI Guide",
      tags: JSON.stringify(["NRI", "Investment", "Legal", "Tax", "Property Management"]),
      published: true,
      featured: true,
      readTime: 7,
      metaTitle: "NRI Guide to Investing in Indian Real Estate | Shumanya Properties",
      metaDescription: "Comprehensive guide for NRIs investing in Indian real estate.",
    },
  ]

  for (const blog of blogs) {
    await prisma.blog.upsert({
      where: { slug: blog.slug },
      update: {},
      create: { ...blog, userId: admin.id },
    })
  }

  const testimonials = [
    { name: "Priya Sharma", location: "Delhi", content: "Shumanya Properties helped us find our dream home in Tech Zone 4. Highly recommended!", rating: TestimonialRating.FIVE, featured: true },
    { name: "Amit Verma", location: "Greater Noida", content: "I invested in a commercial shop near Jewar Airport on their recommendation. Great investment advice!", rating: TestimonialRating.FIVE, featured: true },
    { name: "Sneha Patel", location: "Mumbai", content: "As an NRI, the team made the entire process seamless.", rating: TestimonialRating.FOUR, featured: true },
    { name: "Rahul Singh", location: "Noida", content: "Excellent service and transparent dealings.", rating: TestimonialRating.FIVE, featured: true },
    { name: "Neha Gupta", location: "Gurugram", content: "We were first-time homebuyers and they guided us through everything.", rating: TestimonialRating.FIVE, featured: true },
  ]

  for (const testimonial of testimonials) {
    const id = `seed-${testimonial.name.replace(/\s+/g, "-").toLowerCase()}`
    await prisma.testimonial.upsert({
      where: { id },
      update: {},
      create: { id, ...testimonial },
    })
  }

  const locations = [
    { name: "Tech Zone 4", slug: "tech-zone-4", description: "Premium residential and commercial hub", propertyCount: 12 },
    { name: "Yamuna Expressway", slug: "yamuna-expressway", description: "Prime corridor connecting Greater Noida to Agra", propertyCount: 8 },
    { name: "Sector 10 (Jewar Airport)", slug: "sector-10-jewar-airport", description: "High-growth zone near international airport", propertyCount: 15 },
    { name: "Sector 12", slug: "sector-12", description: "Residential sector in Jewar airport influence zone", propertyCount: 6 },
    { name: "Knowledge Park", slug: "knowledge-park", description: "Well-established residential and educational area", propertyCount: 10 },
  ]

  for (const location of locations) {
    await prisma.location.upsert({
      where: { slug: location.slug },
      update: {},
      create: location,
    })
  }

  await prisma.siteSetting.upsert({
    where: { id: "default" },
    update: { data: JSON.stringify({
      siteName: "Shumanya Properties",
      tagline: "Your Trusted Partner in Real Estate",
      phone: "+91 9990098346",
      whatsapp: "919990098346",
      email: "info@shumanyaproperties.com",
      address: "Sector Alpha, Greater Noida, Uttar Pradesh 201310",
      workingHours: "Mon – Sat: 9:30 AM – 7:00 PM",
    })},
    create: { id: "default", data: JSON.stringify({
      siteName: "Shumanya Properties",
      tagline: "Your Trusted Partner in Real Estate",
      phone: "+91 9990098346",
      whatsapp: "919990098346",
      email: "info@shumanyaproperties.com",
      address: "Sector Alpha, Greater Noida, Uttar Pradesh 201310",
      workingHours: "Mon – Sat: 9:30 AM – 7:00 PM",
    })},
  })

  console.log("Database seeded successfully!")
  console.log("Admin login: admin@shumanyaproperties.com / admin123")
  console.log("Agent login: agent@shumanyaproperties.com / agent123")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
