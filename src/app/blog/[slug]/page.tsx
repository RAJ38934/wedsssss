import { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Calendar, Clock, User, ArrowLeft, Tag, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { Card, CardContent } from "@/components/ui/Card"
import { AnimatedSection } from "@/components/ui/AnimatedSection"
import InquiryForm from "@/components/forms/InquiryForm"
import SubscribeForm from "@/components/forms/SubscribeForm"
import { cn, generateMeta } from "@/lib/utils"

interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  author: string
  authorRole: string
  authorBio: string
  readTime: number
  date: string
  content: string
  headings: string[]
  featured: boolean
}

const blogPosts: BlogPost[] = [
  {
    slug: "jewar-airport-real-estate-impact",
    title: "Jewar Airport: Transforming Greater Noida Real Estate",
    excerpt: "The upcoming Jewar International Airport is set to revolutionize real estate in Greater Noida. Discover why now is the best time to invest.",
    category: "Market Insights",
    author: "Rajesh Shumanya",
    authorRole: "Founder & CEO",
    authorBio: "Rajesh Shumanya is the founder of Shumanya Properties with over 15 years of experience in the Greater Noida real estate market. He specializes in investment advisory and property consulting near Jewar Airport.",
    readTime: 5,
    date: "2026-01-15",
    featured: true,
    headings: ["Overview", "Impact on Property Prices", "Infrastructure Development", "Key Investment Zones", "Future Outlook"],
    content: `
      <h2 id="overview">Overview</h2>
      <p>The Jewar International Airport, officially known as Noida International Airport, is poised to be a game-changer for the real estate landscape in Greater Noida and the surrounding regions. Located in Jewar, Gautam Buddh Nagar, this greenfield airport is being developed with a vision to decongest the Indira Gandhi International Airport and boost economic growth in Western Uttar Pradesh.</p>
      <p>Spread across 5,000 hectares, the airport will be developed in four phases, with an ultimate capacity to handle 6-7 crore passengers annually. The first phase, scheduled for completion by June 2026, will have a single runway and a terminal capable of handling 1.2 crore passengers per year.</p>
      <p>The project has already attracted significant interest from developers, investors, and homebuyers alike. Property prices in nearby sectors have appreciated by 40-60% since the announcement, and experts believe this is just the beginning.</p>

      <h2 id="impact-on-property-prices">Impact on Property Prices</h2>
      <p>One of the most significant effects of the Jewar Airport project has been the sharp rise in property values across Greater Noida. Areas that were once considered peripheral are now prime real estate destinations.</p>
      <ul>
        <li><strong>Sectors near the airport:</strong> Property prices in sectors 10, 12, 14, and 15 have seen appreciation of 50-70% over the last three years.</li>
        <li><strong>Yamuna Expressway corridor:</strong> Land prices along the expressway have tripled since the airport announcement, making it one of the most sought-after investment corridors.</li>
        <li><strong>Tech Zone areas:</strong> With major IT companies setting up campuses nearby, residential and commercial properties in Tech Zones 3, 4, and 5 are in high demand.</li>
        <li><strong>Expected appreciation:</strong> Market analysts predict an additional 30-50% appreciation once the airport becomes operational.</li>
      </ul>
      <p>Investors who entered the market early have already realized substantial returns, and the growth trajectory shows no signs of slowing down.</p>

      <h2 id="infrastructure-development">Infrastructure Development</h2>
      <p>The Jewar Airport project has catalyzed massive infrastructure development across the region. The government has announced several connectivity projects that will further enhance the area's appeal.</p>
      <ul>
        <li><strong>Yamuna Expressway:</strong> The 165-km expressway connecting Greater Noida to Agra has been widened and upgraded.</li>
        <li><strong>Delhi-Meerut RRTS:</strong> The Regional Rapid Transit System will connect Delhi to Meerut via Greater Noida, with a station near the airport.</li>
        <li><strong>Metro extension:</strong> Plans are underway to extend the Delhi Metro's Blue Line to the airport.</li>
        <li><strong>Four-lane roads:</strong> All major arterial roads in the airport influence zone are being upgraded to four-lane standards.</li>
      </ul>
      <p>This infrastructure boom is creating a self-sustaining ecosystem that benefits both residents and businesses.</p>

      <h2 id="key-investment-zones">Key Investment Zones</h2>
      <p>Based on our analysis and market research, here are the top investment hotspots near Jewar Airport:</p>
      <ol>
        <li><strong>Sector 10-15:</strong> Closest residential sectors to the airport with excellent appreciation potential.</li>
        <li><strong>Yamuna Expressway Industrial Area:</strong> Perfect for commercial and industrial investments.</li>
        <li><strong>Ecotech Zones:</strong> Emerging as preferred residential areas with good social infrastructure.</li>
        <li><strong>Greater Noida West (Noida Extension):</strong> Affordable housing options with good connectivity.</li>
      </ol>
      <p>Each zone offers unique advantages depending on your investment goals, budget, and timeline.</p>

      <h2 id="future-outlook">Future Outlook</h2>
      <p>The Jewar Airport is more than just a transportation hub; it is a catalyst for comprehensive regional development. With the government's focus on infrastructure, the influx of businesses, and growing demand for quality housing, the future of Greater Noida real estate looks exceptionally bright.</p>
      <p>At Shumanya Properties, we recommend a strategic approach to investing in this region. Whether you are looking for a home, a commercial space, or a pure investment, the key is to act at the right time and in the right location.</p>
      <p>The window of opportunity is still open, but with each passing month, property prices edge higher. Now is the time to make your move and secure your stake in one of India's most promising real estate markets.</p>
    `
  },
  {
    slug: "nri-guide-investing-indian-real-estate",
    title: "NRI Guide: Investing in Indian Real Estate 2026",
    excerpt: "A comprehensive guide for NRIs looking to invest in Indian real estate. Tax benefits, regulations, and top locations to consider.",
    category: "NRI Guide",
    author: "Priya Sharma",
    authorRole: "Legal & Compliance Head",
    authorBio: "Priya Sharma heads the legal and compliance division at Shumanya Properties. With a background in real estate law, she has helped hundreds of NRIs navigate the Indian property market with confidence.",
    readTime: 8,
    date: "2026-02-01",
    featured: true,
    headings: ["Why Invest in India?", "Legal Framework for NRIs", "Tax Implications", "Financing Options", "Top Locations for NRI Investment", "Common Pitfalls to Avoid"],
    content: `
      <h2 id="why-invest-in-india">Why Invest in India?</h2>
      <p>India's real estate market has emerged as one of the most attractive investment destinations for Non-Resident Indians (NRIs). With a growing economy, favourable demographics, and policy reforms, the timing has never been better for NRI investors.</p>
      <p>The Indian government has implemented several reforms to make property investment easier for NRIs, including streamlined approval processes, transparent transaction systems like RERA, and attractive tax benefits for specific property types.</p>

      <h2 id="legal-framework-for-nris">Legal Framework for NRIs</h2>
      <p>Understanding the legal framework is crucial for NRI investors. Here are the key points you need to know:</p>
      <ul>
        <li><strong>FEMA Guidelines:</strong> The Foreign Exchange Management Act (FEMA) governs NRI property investments. NRIs can purchase residential and commercial properties but cannot acquire agricultural land, plantation property, or farmhouses.</li>
        <li><strong>RERA Registration:</strong> All new real estate projects must be registered under RERA, ensuring transparency and timely delivery.</li>
        <li><strong>Power of Attorney:</strong> NRIs can execute a Power of Attorney to authorize a trusted person in India to handle transactions on their behalf.</li>
        <li><strong>Repatriation Rules:</strong> Sale proceeds can be repatriated subject to certain conditions and limits.</li>
      </ul>

      <h2 id="tax-implications">Tax Implications</h2>
      <p>Tax planning is an essential aspect of NRI property investment. Here's what you should know:</p>
      <ul>
        <li><strong>TDS on Property Purchase:</strong> NRIs must deduct TDS at 20% (plus surcharge) on property value exceeding ₹50 lakh.</li>
        <li><strong>Capital Gains Tax:</strong> Long-term capital gains (holding period >2 years) are taxed at 20% with indexation benefit.</li>
        <li><strong>Rental Income:</strong> Rental income is taxable in India, but NRIs can claim deductions for maintenance, municipal taxes, and home loan interest.</li>
        <li><strong>Double Taxation Avoidance Agreement (DTAA):</strong> India has DTAA with many countries, preventing double taxation of the same income.</li>
      </ul>

      <h2 id="financing-options">Financing Options</h2>
      <p>Several Indian banks and financial institutions offer home loans specifically designed for NRIs. Key features include:</p>
      <ul>
        <li>Loan amounts up to 80% of the property value</li>
        <li>Interest rates competitive with resident borrowers</li>
        <li>Repayment through NRE/NRO account automatic debits</li>
        <li>Pre-EMI interest options during construction phase</li>
      </ul>

      <h2 id="top-locations-for-nri-investment">Top Locations for NRI Investment</h2>
      <p>Based on our expertise, these locations offer the best potential for NRI investors:</p>
      <ol>
        <li><strong>Greater Noida (Jewar Airport Zone):</strong> Highest growth potential due to the new airport and infrastructure development.</li>
        <li><strong>Bangalore:</strong> Strong IT hub with consistent rental demand and appreciation.</li>
        <li><strong>Hyderabad:</strong> Growing commercial hub with affordable property prices.</li>
        <li><strong>Pune:</strong> Excellent educational institutions and IT infrastructure.</li>
        <li><strong>Ahmedabad:</strong> Rapidly developing city with good connectivity.</li>
      </ol>

      <h2 id="common-pitfalls-to-avoid">Common Pitfalls to Avoid</h2>
      <p>Learn from the experiences of other NRI investors and avoid these common mistakes:</p>
      <ul>
        <li>Not verifying the builder's track record and RERA registration</li>
        <li>Overlooking hidden costs like stamp duty, registration, and maintenance fees</li>
        <li>Ignoring the importance of a thorough title search</li>
        <li>Failing to plan for property management and maintenance</li>
        <li>Not consulting with a local real estate expert before making a decision</li>
      </ul>
    `
  },
  {
    slug: "top-5-areas-invest-greater-noida-2026",
    title: "Top 5 Areas to Invest in Greater Noida for 2026",
    excerpt: "Our expert analysis of the top investment hotspots in Greater Noida for 2026, including ROI projections and development plans.",
    category: "Investment",
    author: "Amit Verma",
    authorRole: "Senior Investment Advisor",
    authorBio: "Amit Verma is a senior investment advisor at Shumanya Properties with expertise in market analysis and investment strategy. He has guided over 500 clients in making profitable real estate investments.",
    readTime: 6,
    date: "2026-03-10",
    featured: true,
    headings: ["Sector 10: The Airport Gateway", "Yamuna Expressway Corridor", "Tech Zone 4: The IT Hub", "Sector 12: Affordable Living", "Ecotech 3: Emerging Residential Zone"],
    content: `
      <h2 id="sector-10-the-airport-gateway">Sector 10: The Airport Gateway</h2>
      <p>Sector 10 has emerged as the most sought-after residential locality in Greater Noida, thanks to its proximity to the Jewar Airport. Located just 5 km from the airport terminal, this sector offers a perfect blend of convenience and lifestyle.</p>
      <p>Property prices in Sector 10 have appreciated by 65% over the past two years, and with several new projects launching, the growth momentum is expected to continue. The sector boasts excellent social infrastructure including schools, hospitals, and shopping complexes.</p>
      <p><strong>Expected ROI (2026-2028):</strong> 25-35%</p>

      <h2 id="yamuna-expressway-corridor">Yamuna Expressway Corridor</h2>
      <p>The Yamuna Expressway corridor has transformed from a mere transportation route into a thriving real estate hub. With direct connectivity to Agra and the upcoming airport, this corridor offers unmatched investment potential.</p>
      <p>Commercial properties along the expressway have seen the highest appreciation, with some sectors reporting gains of up to 80%. The corridor is also witnessing significant industrial development, with several logistics parks and warehouses coming up.</p>
      <p><strong>Expected ROI (2026-2028):</strong> 30-40%</p>

      <h2 id="tech-zone-4-the-it-hub">Tech Zone 4: The IT Hub</h2>
      <p>Tech Zone 4 is emerging as Greater Noida's premier IT destination. With major companies like HCL, Infosys, and Wipro setting up campuses in the vicinity, the demand for both residential and commercial properties has skyrocketed.</p>
      <p>The area offers excellent rental yields of 4-5%, making it attractive for investors looking for steady income. Several premium apartment projects are underway, catering to the IT workforce.</p>
      <p><strong>Expected ROI (2026-2028):</strong> 20-30%</p>

      <h2 id="sector-12-affordable-living">Sector 12: Affordable Living</h2>
      <p>For investors with a modest budget, Sector 12 presents an excellent opportunity. This sector offers affordable housing options without compromising on connectivity or amenities.</p>
      <p>The government's focus on affordable housing and the extension of the metro line to this sector make it a smart choice for long-term investment. Property prices are still at reasonable levels, leaving room for significant appreciation.</p>
      <p><strong>Expected ROI (2026-2028):</strong> 20-25%</p>

      <h2 id="ecotech-3-emerging-residential-zone">Ecotech 3: Emerging Residential Zone</h2>
      <p>Ecotech 3 is one of the most promising emerging residential zones in Greater Noida. With wide roads, good drainage systems, and proximity to the Yamuna Expressway, this area is attracting both end-users and investors.</p>
      <p>Several group housing projects are in the pipeline, and property prices are still at an early stage of growth. Early investors stand to gain the most as the area develops.</p>
      <p><strong>Expected ROI (2026-2028):</strong> 35-45%</p>
    `
  },
  {
    slug: "real-estate-tips-first-time-homebuyers",
    title: "Essential Tips for First-Time Homebuyers in 2026",
    excerpt: "Buying your first home? Here are expert tips to navigate the real estate market with confidence and make a smart investment.",
    category: "Buying Guide",
    author: "Neha Gupta",
    authorRole: "Customer Relations Manager",
    authorBio: "Neha Gupta manages customer relations at Shumanya Properties and has personally guided hundreds of first-time homebuyers through the purchasing process. She is passionate about making home buying accessible and stress-free.",
    readTime: 7,
    date: "2026-04-05",
    featured: false,
    headings: ["Set a Realistic Budget", "Choose the Right Location", "Verify the Builder", "Understand the Legal Process", "Inspect Before You Invest", "Plan for Hidden Costs"],
    content: `
      <h2 id="set-a-realistic-budget">Set a Realistic Budget</h2>
      <p>The first and most important step in your home-buying journey is setting a realistic budget. Your budget should not just cover the property cost but also include additional expenses like stamp duty, registration fees, GST, and maintenance charges.</p>
      <p>A good rule of thumb is to ensure that your monthly EMI does not exceed 40% of your monthly income. Use online EMI calculators to get a clear picture of your repayment capacity before you start property hunting.</p>

      <h2 id="choose-the-right-location">Choose the Right Location</h2>
      <p>Location is the most critical factor that determines both your quality of life and the investment value of your property. Consider these factors when choosing a location:</p>
      <ul>
        <li>Proximity to your workplace or business area</li>
        <li>Availability of schools, hospitals, and shopping centers</li>
        <li>Connectivity via public transport and major roads</li>
        <li>Future development plans and infrastructure projects</li>
        <li>Neighborhood safety and community vibe</li>
      </ul>

      <h2 id="verify-the-builder">Verify the Builder</h2>
      <p>One of the biggest mistakes first-time homebuyers make is not thoroughly verifying the builder. Always check:</p>
      <ul>
        <li>RERA registration number and project status on the RERA website</li>
        <li>Builder's track record with previous projects</li>
        <li>Customer reviews and feedback online</li>
        <li>Financial health of the builder company</li>
        <li>Legal approvals and clearances for the project</li>
      </ul>

      <h2 id="understand-the-legal-process">Understand the Legal Process</h2>
      <p>The legal process of buying a property involves several steps. Having a basic understanding will help you avoid pitfalls:</p>
      <ol>
        <li>Title search and due diligence of the property</li>
        <li>Drafting and signing of the agreement to sell</li>
        <li>Payment of stamp duty and registration fees</li>
        <li>Execution of the sale deed and registration</li>
        <li>Mutation of the property in your name with local authorities</li>
      </ol>

      <h2 id="inspect-before-you-invest">Inspect Before You Invest</h2>
      <p>Never buy a property without physically inspecting it. Even for under-construction properties, visit the site to check:</p>
      <ul>
        <li>Construction quality and materials used</li>
        <li>Floor plan matches the brochure</li>
        <li>Natural light and ventilation</li>
        <li>Plumbing and electrical fittings</li>
        <li>Common areas and amenities</li>
      </ul>

      <h2 id="plan-for-hidden-costs">Plan for Hidden Costs</h2>
      <p>Many first-time buyers focus only on the property price and overlook additional costs. Budget for these expenses:</p>
      <ul>
        <li>Stamp duty: 5-7% of property value (varies by state)</li>
        <li>Registration fee: 1-2% of property value</li>
        <li>GST: 1-5% for under-construction properties</li>
        <li>Maintenance deposit: Usually 6-12 months of maintenance charges</li>
        <li>Legal and consultancy fees</li>
        <li>Interior furnishing and moving costs</li>
      </ul>
    `
  }
]

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) return {}
  return generateMeta(
    post.title,
    post.excerpt,
    `/blog/${post.slug}`
  )
}

function getPost(slug: string) {
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) notFound()
  return post
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)

  const currentIndex = blogPosts.findIndex((p) => p.slug === slug)
  const otherPosts = blogPosts.filter((_, i) => i !== currentIndex).slice(0, 3)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            author: {
              "@type": "Person",
              name: post.author
            },
            datePublished: post.date,
            dateModified: post.date,
            publisher: {
              "@type": "Organization",
              name: "Shumanya Properties",
              logo: {
                "@type": "ImageObject",
                url: "https://shumanyaproperties.com/logo.png"
              }
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://shumanyaproperties.com/blog/${post.slug}`
            }
          })
        }}
      />

      <AnimatedSection direction="up">
        <section className="py-8 md:py-12 bg-muted">
          <div className="container-wide">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/blog" className="flex items-center gap-2 text-muted-foreground">
                <ArrowLeft className="h-4 w-4" />
                Back to Blog
              </Link>
            </Button>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection direction="up">
        <section className="pb-8 md:pb-12">
          <div className="container-wide">
            <div className="aspect-[21/9] rounded-2xl bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 flex items-center justify-center overflow-hidden">
              <div className="text-center">
                <span className="text-7xl">📰</span>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      <section className="pb-16 md:pb-24">
        <div className="container-wide">
          <div className="grid lg:grid-cols-[1fr_360px] gap-10 lg:gap-14">
            <div>
              <AnimatedSection direction="up">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge variant="navy">{post.category}</Badge>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(post.date).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime} min read
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <User className="h-3.5 w-3.5" />
                    {post.author}
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight">
                  {post.title}
                </h1>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  {post.excerpt}
                </p>
              </AnimatedSection>

              <AnimatedSection direction="up" delay={0.1}>
                <div
                  className="mt-10 prose prose-lg max-w-none text-muted-foreground [&_h2]:text-primary [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:scroll-mt-20 [&_p]:leading-relaxed [&_ul]:space-y-2 [&_ol]:space-y-2 [&_li]:leading-relaxed [&_strong]:text-primary"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
              </AnimatedSection>

              <AnimatedSection direction="up" delay={0.2}>
                <div className="mt-10 pt-8 border-t border-border">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Tag className="h-4 w-4" />
                      <span>Share this article:</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=https://shumanyaproperties.com/blog/${post.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
                        aria-label="Share on Facebook"
                      >
                         <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                       </a>
                       <a
                         href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=https://shumanyaproperties.com/blog/${post.slug}`}
                         target="_blank"
                         rel="noopener noreferrer"
                         className="flex items-center justify-center h-10 w-10 rounded-full bg-sky-100 text-sky-700 hover:bg-sky-200 transition-colors"
                         aria-label="Share on Twitter"
                       >
                         <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                       </a>
                       <a
                         href={`https://www.linkedin.com/shareArticle?mini=true&url=https://shumanyaproperties.com/blog/${post.slug}&title=${encodeURIComponent(post.title)}`}
                         target="_blank"
                         rel="noopener noreferrer"
                         className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
                         aria-label="Share on LinkedIn"
                       >
                         <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                      </a>
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(`${post.title} https://shumanyaproperties.com/blog/${post.slug}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center h-10 w-10 rounded-full bg-green-100 text-green-700 hover:bg-green-200 transition-colors"
                        aria-label="Share on WhatsApp"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection direction="up" delay={0.3}>
                <div className="mt-8 p-6 md:p-8 rounded-xl bg-muted border border-border flex flex-col sm:flex-row gap-5 items-start">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center shrink-0">
                    <User className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-primary">{post.author}</h3>
                    <p className="text-sm text-accent-dark font-medium">{post.authorRole}</p>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{post.authorBio}</p>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
              <AnimatedSection direction="right">
                <Card>
                  <CardContent>
                    <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4 flex items-center gap-2">
                      <Tag className="h-4 w-4 text-accent" />
                      Table of Contents
                    </h3>
                    <nav className="space-y-1">
                      {post.headings.map((heading) => (
                        <a
                          key={heading}
                          href={`#${heading.toLowerCase().replace(/\s+/g, "-")}`}
                          className="block text-sm text-muted-foreground hover:text-accent transition-colors py-1.5 border-l-2 border-border hover:border-accent pl-3"
                        >
                          {heading}
                        </a>
                      ))}
                    </nav>
                  </CardContent>
                </Card>
              </AnimatedSection>

              <AnimatedSection direction="right" delay={0.1}>
                <Card>
                  <CardContent>
                    <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4 flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-accent" />
                      Recent Posts
                    </h3>
                    <div className="space-y-4">
                      {otherPosts.slice(0, 3).map((rp) => (
                        <Link
                          key={rp.slug}
                          href={`/blog/${rp.slug}`}
                          className="group block"
                        >
                          <div className="aspect-[16/9] rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center mb-2 overflow-hidden">
                            <span className="text-2xl">📄</span>
                          </div>
                          <Badge variant="accent" className="mb-1.5">{rp.category}</Badge>
                          <h4 className="text-sm font-medium text-primary group-hover:text-accent transition-colors line-clamp-2 leading-snug">
                            {rp.title}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {rp.readTime} min read
                          </p>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>

              <AnimatedSection direction="right" delay={0.2}>
                <Card className="bg-primary text-white border-primary">
                  <CardContent>
                    <h3 className="text-sm font-semibold uppercase tracking-wider mb-2">
                      Subscribe
                    </h3>
                    <p className="text-sm text-white/70 mb-4">
                      Get the latest real estate insights delivered to your inbox.
                    </p>
                    <SubscribeForm variant="dark" />
                  </CardContent>
                </Card>
              </AnimatedSection>
            </aside>
          </div>
        </div>
      </section>

      {otherPosts.length > 0 && (
        <AnimatedSection direction="up">
          <section className="py-16 md:py-24 bg-muted">
            <div className="container-wide">
              <div className="max-w-2xl mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-primary">Related Articles</h2>
                <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
                  Explore more insights from our expert team.
                </p>
                <div className="mt-4 h-1 w-16 bg-accent rounded-full" />
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {otherPosts.map((rp, i) => (
                  <AnimatedSection key={rp.slug} delay={i * 0.1} direction="up">
                    <Card hover className="overflow-hidden h-full flex flex-col">
                      <div className="aspect-[16/9] bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                        <span className="text-4xl">📰</span>
                      </div>
                      <CardContent className="flex flex-col flex-1">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                          <Badge variant="navy">{rp.category}</Badge>
                          <span>{rp.readTime} min read</span>
                        </div>
                        <h3 className="font-semibold text-primary line-clamp-2">{rp.title}</h3>
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-2 flex-1">{rp.excerpt}</p>
                        <Button variant="ghost" size="sm" className="mt-3 p-0 hover:bg-transparent hover:text-accent" asChild>
                          <Link href={`/blog/${rp.slug}`}>Read More →</Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>
      )}

      <AnimatedSection direction="up">
        <section className="py-16 md:py-24 bg-primary text-white">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge variant="accent" className="mb-4">Get In Touch</Badge>
                <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                  Ready to Make Your Move?
                </h2>
                <p className="mt-4 text-white/70 text-lg leading-relaxed">
                  Whether you are looking to invest near Jewar Airport or find your dream home in Greater Noida,
                  our expert team is here to help. Schedule a free consultation today.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button size="lg" asChild>
                    <Link href="/contact">Schedule a Visit</Link>
                  </Button>
                  <Button size="lg" variant="white" asChild>
                    <a href="tel:+919990098346">Call +91 9990098346</a>
                  </Button>
                </div>
              </div>
              <Card className="bg-white/5 border-white/10 [&_input]:bg-white/10 [&_input]:border-white/20 [&_input]:text-white [&_input::placeholder]:text-white/40 [&_label]:text-white/80 [&_select]:bg-white/10 [&_select]:border-white/20 [&_select]:text-white [&_textarea]:bg-white/10 [&_textarea]:border-white/20 [&_textarea]:text-white">
                <CardContent>
                  <h3 className="text-lg font-semibold text-white mb-4">Quick Enquiry</h3>
                  <InquiryForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </>
  )
}
