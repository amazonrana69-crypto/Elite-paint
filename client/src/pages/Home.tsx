import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronRight, MapPin, Phone, Mail, Star } from "lucide-react";
import { useState } from "react";

/**
 * Design Philosophy: Warm Artisanal with Textured Elegance
 * - Warm color palette (beige, burnt orange, sage green)
 * - Organic curved dividers and flowing layouts
 * - Serif typography for elegance, sans-serif for readability
 * - Emphasis on craftsmanship and before/after transformations
 */

export default function Home() {
  const [activeTab, setActiveTab] = useState("residential");

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">EP</span>
            </div>
            <span className="font-serif text-xl font-semibold text-foreground">Elite Painting</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-foreground hover:text-primary transition">Services</a>
            <a href="#portfolio" className="text-foreground hover:text-primary transition">Portfolio</a>
            <a href="#contact" className="text-foreground hover:text-primary transition">Contact</a>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Get Quote
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-secondary/5" />
        <div className="relative container mx-auto px-4 py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <div className="space-y-2">
              <div className="inline-block">
                <span className="text-sm font-medium text-primary uppercase tracking-widest">Professional Painting Services</span>
              </div>
              <h1 className="text-foreground leading-tight">
                Transform Your Space with Expert Craftsmanship
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                From residential homes to commercial plazas, our skilled painters deliver exceptional results with meticulous attention to detail and premium quality finishes.
              </p>
            </div>
            <div className="accent-line" />
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="btn-primary">
                Schedule Consultation
                <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5">
                View Portfolio
              </Button>
            </div>
            <div className="flex gap-8 pt-4 text-sm">
              <div>
                <div className="font-semibold text-primary text-xl">500+</div>
                <div className="text-muted-foreground">Projects Completed</div>
              </div>
              <div>
                <div className="font-semibold text-primary text-xl">15+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
              <div>
                <div className="font-semibold text-primary text-xl">98%</div>
                <div className="text-muted-foreground">Client Satisfaction</div>
              </div>
            </div>
          </div>
          <div className="relative h-96 md:h-full min-h-96 rounded-xl overflow-hidden shadow-2xl">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/Q94zNpUP2jk5CqrxUIQtky/sandbox/mUZrLgEuxlFYm4jfj2W9uJ-img-1_1770111427000_na1fn_aGVyby1yZXNpZGVudGlhbC1wYWludGluZw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvUTk0ek5wVVAyams1Q3FyeFVJUXRreS9zYW5kYm94L21VWnJMZ0V1eGxGWW00amZqMlc5dUotaW1nLTFfMTc3MDExMTQyNzAwMF9uYTFmbl9hR1Z5YnkxeVpYTnBaR1Z1ZEdsaGJDMXdZV2x1ZEdsdVp3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=AaOsfjkuPxj2perdmkCZgEQSrcn4usPUcIO3bgvPIFE-x6PqdVcsyt9iGvrz1oPFGmPabbcmr6wrZcQM5GP8pgCD8qsxiGoLF1cM1xUkdg5O~MGPGuS~7OOi0SmdoiO36NeSSpLFO3~KyDzrXqR~vuxMvGaBFHlAtzByzQ1aT5lKG6ZoXF-pUHMdwZVRfm36zyOKx5~Jk6kJyxfcTvGk9DqUt7A~HjkZug1A5LoVh22xKJU5E8tSvki6kK5RwQMzP7U8I~d~YMw~0GcVBDPicCSsnjgv4F7R6IYUZskAQjw4Iwf1hhhfXa7KYevC-RsoEAPRZnaNFxzJx6HLLfA3BA__"
              alt="Professional painter at work"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32 bg-gradient-to-b from-transparent via-accent/5 to-transparent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Our Expertise</span>
            <h2 className="text-foreground">Comprehensive Painting Solutions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We specialize in residential, commercial, and specialty painting projects across homes, offices, plazas, and markets.
            </p>
            <div className="flex justify-center">
              <div className="accent-line" />
            </div>
          </div>

          {/* Service Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              { id: "residential", label: "Residential" },
              { id: "commercial", label: "Commercial" },
              { id: "plaza", label: "Plaza & Retail" },
              { id: "specialty", label: "Specialty" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Service Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {activeTab === "residential" && (
              <>
                <ServiceCard
                  icon="🏠"
                  title="Interior Painting"
                  description="Transform your living spaces with premium interior paints, expert color selection, and flawless application."
                  features={["Wall preparation", "Color consultation", "Trim work", "Cleanup included"]}
                />
                <ServiceCard
                  icon="🚪"
                  title="Exterior Painting"
                  description="Protect and beautify your home's exterior with weather-resistant finishes and professional craftsmanship."
                  features={["Pressure washing", "Surface prep", "Caulking", "Warranty included"]}
                />
                <ServiceCard
                  icon="✨"
                  title="Cabinet Refinishing"
                  description="Give your kitchen and bathrooms a fresh look with expert cabinet painting and refinishing services."
                  features={["Staining", "Painting", "Hardware updates", "Durable finish"]}
                />
              </>
            )}
            {activeTab === "commercial" && (
              <>
                <ServiceCard
                  icon="🏢"
                  title="Office Spaces"
                  description="Professional painting for corporate offices with minimal disruption to your business operations."
                  features={["After-hours work", "Project management", "Quality assurance", "Eco-friendly paints"]}
                />
                <ServiceCard
                  icon="🏭"
                  title="Industrial Painting"
                  description="Durable coatings for warehouses, factories, and industrial facilities with specialized finishes."
                  features={["Epoxy coatings", "Safety compliance", "Equipment rental", "Bulk discounts"]}
                />
                <ServiceCard
                  icon="🎨"
                  title="Commercial Interiors"
                  description="Transform commercial spaces with custom color schemes and professional-grade finishes."
                  features={["Design consultation", "Accent walls", "Branding integration", "Fast turnaround"]}
                />
              </>
            )}
            {activeTab === "plaza" && (
              <>
                <ServiceCard
                  icon="🛍️"
                  title="Retail Spaces"
                  description="Eye-catching finishes for retail stores and shopping centers that enhance customer experience."
                  features={["Brand colors", "Display areas", "Storefront painting", "Quick turnaround"]}
                />
                <ServiceCard
                  icon="🍽️"
                  title="Restaurant & Café"
                  description="Create inviting atmospheres in dining establishments with specialty paints and finishes."
                  features={["Food-safe paints", "Accent walls", "Ceiling work", "Evening service"]}
                />
                <ServiceCard
                  icon="🏪"
                  title="Market Facilities"
                  description="Professional painting for market buildings and common areas with durable, easy-clean finishes."
                  features={["High-traffic areas", "Washable finishes", "Maintenance support", "Bulk projects"]}
                />
              </>
            )}
            {activeTab === "specialty" && (
              <>
                <ServiceCard
                  icon="🎭"
                  title="Faux Finishes"
                  description="Artistic painting techniques including faux finishes, murals, and decorative effects."
                  features={["Murals", "Textured finishes", "Metallic effects", "Custom designs"]}
                />
                <ServiceCard
                  icon="🛡️"
                  title="Protective Coatings"
                  description="Specialized coatings for protection against weather, chemicals, and wear."
                  features={["Epoxy", "Polyurethane", "Waterproofing", "Anti-corrosion"]}
                />
                <ServiceCard
                  icon="🌿"
                  title="Eco-Friendly Options"
                  description="Sustainable painting solutions using low-VOC and environmentally responsible products."
                  features={["Low-VOC paints", "Eco-certified", "Sustainable practices", "Health-safe"]}
                />
              </>
            )}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Our Work</span>
            <h2 className="text-foreground">Recent Projects & Transformations</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how we've transformed spaces across residential, commercial, and specialty projects.
            </p>
            <div className="flex justify-center">
              <div className="accent-line" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Before/After Transformation */}
            <div className="card-artisan overflow-hidden">
              <div className="relative h-96 bg-muted">
                <img
                  src="https://private-us-east-1.manuscdn.com/sessionFile/Q94zNpUP2jk5CqrxUIQtky/sandbox/mUZrLgEuxlFYm4jfj2W9uJ-img-3_1770111429000_na1fn_aGVyby10cmFuc2Zvcm1hdGlvbg.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvUTk0ek5wVVAyams1Q3FyeFVJUXRreS9zYW5kYm94L21VWnJMZ0V1eGxGWW00amZqMlc5dUotaW1nLTNfMTc3MDExMTQyOTAwMF9uYTFmbl9hR1Z5YnkxMGNtRnVjMlp2Y20xaGRHbHZiZy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=TgeQRXPuw2eb91NvDM6DGbKW2EbOjRmame2bNEbGR6JCz2R0akU1v3bCUU289NTGGKcn5UC2l0BuOzb~lcb0lYmU-k1gCR1541QEp4eG~mAj0kiGrjiBlTrWmOZFO-Tggv2uDYrES-~dSWbROE8Xh5BoBv9IhRPshXo25TLtAMwFF8B-AH9MNOxLt~~JUtxgFCkKREfoLIPuluZ8GAgulLfiNd61KyIw-4aI6oYbYxwfTiUY-udMiR4SWITE9Vr5pJ7TfXRoL5bwMry8mE9oeaFo3wgKuWyjMymcFqUbWDvizfkXVfS4XGpQ2fNOUO0jaupwVeEzTbq3rs8kSx3QCw__"
                  alt="Living room transformation"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-serif font-semibold text-foreground">Living Room Transformation</h3>
                <p className="text-muted-foreground">Complete interior refresh with premium finishes and custom color selection.</p>
                <div className="flex gap-4 text-sm">
                  <span className="px-3 py-1 bg-accent/20 text-primary rounded-full">Residential</span>
                  <span className="px-3 py-1 bg-secondary/20 text-secondary rounded-full">Interior</span>
                </div>
              </div>
            </div>

            {/* Commercial Project */}
            <div className="card-artisan overflow-hidden">
              <div className="relative h-96 bg-muted">
                <img
                  src="https://private-us-east-1.manuscdn.com/sessionFile/Q94zNpUP2jk5CqrxUIQtky/sandbox/mUZrLgEuxlFYm4jfj2W9uJ-img-2_1770111434000_na1fn_aGVyby1jb21tZXJjaWFsLXBhaW50aW5n.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvUTk0ek5wVVAyams1Q3FyeFVJUXRreS9zYW5kYm94L21VWnJMZ0V1eGxGWW00amZqMlc5dUotaW1nLTJfMTc3MDExMTQzNDAwMF9uYTFmbl9hR1Z5YnkxamIyMXRaWEpqYVdGc0xYQmhhVzUwYVc1bi5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=M4ryM6bm~XywGkNjpR1NtOOiOWi8D-jBSEGyzKy5uSNsZpZKpR6LBRKKW0HGM3P5e0nK0MejLv-5D1RRYiL4ILM3~CyJgX~~r7lyoYFZSYBRfCsZwp2l14W7Q4rnXiU89mS37F6qC3mfnclcd0UzzcIuRfQiGSl3IuLK1CxCVY4z3aFtsCYzh3c20VUoPpXEM3ljownYS2OBiRyD5zQlqX9sDzeZdIWH37iPmzvec0WESjGMYNnWas~tYvpZPuwcrzuso6DIBb1TPmkEUsWP8LSvlI~W8VNicHjBpWuitr7u3gJgrQZXx3kiKOsPQ~bDIpbHwr4IZfjnt6RXL68y0w__"
                  alt="Commercial plaza painting"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-serif font-semibold text-foreground">Commercial Plaza Exterior</h3>
                <p className="text-muted-foreground">Professional exterior painting for modern commercial building with premium finishes.</p>
                <div className="flex gap-4 text-sm">
                  <span className="px-3 py-1 bg-accent/20 text-primary rounded-full">Commercial</span>
                  <span className="px-3 py-1 bg-secondary/20 text-secondary rounded-full">Exterior</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="btn-primary">
              View Full Portfolio
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-accent/10 to-transparent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Client Reviews</span>
            <h2 className="text-foreground">What Our Clients Say</h2>
            <div className="flex justify-center">
              <div className="accent-line" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Homeowner",
                text: "Elite Painting transformed our home beautifully. The attention to detail and professionalism was exceptional. Highly recommended!",
                rating: 5
              },
              {
                name: "Michael Chen",
                role: "Business Owner",
                text: "We hired them for our office renovation. They completed the project on time and the quality exceeded our expectations.",
                rating: 5
              },
              {
                name: "Emma Rodriguez",
                role: "Property Manager",
                text: "Outstanding service for our commercial plaza. The team was professional, efficient, and the results are fantastic."
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="card-artisan p-6 space-y-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-accent text-accent"
                    />
                  ))}
                </div>
                <p className="text-foreground italic">{testimonial.text}</p>
                <div className="pt-4 border-t border-border">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-sm font-medium text-primary uppercase tracking-widest">Get In Touch</span>
                <h2 className="text-foreground">Ready to Transform Your Space?</h2>
                <p className="text-lg text-muted-foreground">
                  Contact us today for a free consultation and quote. Our team is ready to bring your vision to life.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Phone</p>
                    <p className="text-muted-foreground">(555) 123-4567</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <p className="text-muted-foreground">info@elitepainting.com</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Location</p>
                    <p className="text-muted-foreground">123 Paint Street, City, State 12345</p>
                  </div>
                </div>
              </div>

              <div className="accent-line" />

              <div className="space-y-3">
                <p className="text-sm font-medium text-foreground">Business Hours</p>
                <p className="text-muted-foreground">Monday - Friday: 8:00 AM - 6:00 PM</p>
                <p className="text-muted-foreground">Saturday: 9:00 AM - 4:00 PM</p>
                <p className="text-muted-foreground">Sunday: Closed</p>
              </div>
            </div>

            <div className="card-artisan p-8 space-y-6">
              <h3 className="text-2xl font-serif font-semibold text-foreground">Request a Quote</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Project Type</label>
                  <select className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>Select a service</option>
                    <option>Residential Interior</option>
                    <option>Residential Exterior</option>
                    <option>Commercial</option>
                    <option>Specialty</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <Button className="w-full btn-primary">
                  Send Request
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">EP</span>
                </div>
                <span className="font-serif text-lg font-semibold">Elite Painting</span>
              </div>
              <p className="text-sm opacity-75">Professional painting services for residential and commercial projects.</p>
            </div>
            <div className="space-y-3">
              <p className="font-semibold text-sm">Services</p>
              <ul className="text-sm space-y-2 opacity-75">
                <li><a href="#" className="hover:opacity-100 transition">Residential</a></li>
                <li><a href="#" className="hover:opacity-100 transition">Commercial</a></li>
                <li><a href="#" className="hover:opacity-100 transition">Specialty</a></li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="font-semibold text-sm">Company</p>
              <ul className="text-sm space-y-2 opacity-75">
                <li><a href="#" className="hover:opacity-100 transition">About</a></li>
                <li><a href="#" className="hover:opacity-100 transition">Portfolio</a></li>
                <li><a href="#" className="hover:opacity-100 transition">Contact</a></li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="font-semibold text-sm">Legal</p>
              <ul className="text-sm space-y-2 opacity-75">
                <li><a href="#" className="hover:opacity-100 transition">Privacy</a></li>
                <li><a href="#" className="hover:opacity-100 transition">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 pt-8 text-center text-sm opacity-75">
            <p>&copy; 2026 Elite Painting Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ServiceCard({ icon, title, description, features }: {
  icon: string;
  title: string;
  description: string;
  features: string[];
}) {
  return (
    <div className="card-artisan p-6 space-y-4 h-full flex flex-col">
      <div className="text-4xl">{icon}</div>
      <h4 className="text-xl font-serif font-semibold text-foreground">{title}</h4>
      <p className="text-muted-foreground flex-grow">{description}</p>
      <ul className="space-y-2 text-sm">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-center gap-2 text-foreground">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}
