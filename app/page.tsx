import { Phone, Mail, MapPin, Clock, CheckCircle2, Wrench, Truck, HardHat, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function CraneRentalPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/95 backdrop-blur-sm z-50 border-b border-warning/20">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HardHat className="h-8 w-8 text-warning" />
            <span className="text-2xl font-bold text-white">SAI JYOTHI EARTH MOVERS</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-white hover:text-warning transition-colors">
              Services
            </a>
            <a href="#pricing" className="text-white hover:text-warning transition-colors">
              Pricing
            </a>
            <a href="#contact" className="text-white hover:text-warning transition-colors">
              Contact
            </a>
            <Button size="sm" className="bg-warning hover:bg-warning/90 text-black font-bold">
              <Phone className="h-4 w-4 mr-2" />
              Call Now
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-900 to-zinc-800" />
        <img
          src="/construction-crane-and-heavy-equipment-at-work-sit.jpg"
          alt="Construction equipment"
          className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
        />

        <div className="container relative z-10 mx-auto px-4 py-20 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance">
              Reliable Crane &amp; JCB Rental Services
            </h1>
            <p className="text-xl md:text-2xl text-zinc-300 mb-8 text-balance">
              Heavy Equipment Rental • Professional Operators • 24/7 Availability
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-warning hover:bg-warning/90 text-black font-bold text-lg px-8 py-6">
                Book Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-warning text-warning hover:bg-warning hover:text-black font-bold text-lg px-8 py-6 bg-transparent"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call Dealer
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm py-6 border-t border-warning/20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold text-warning">500+</div>
                <div className="text-sm text-zinc-400">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-warning">5+</div>
                <div className="text-sm text-zinc-400">Heavy Machines</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-warning">24/7</div>
                <div className="text-sm text-zinc-400">Support Available</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-warning">100%</div>
                <div className="text-sm text-zinc-400">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-zinc-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Professional equipment rental with experienced operators for all your construction needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-zinc-800 border-zinc-700 hover:border-warning transition-all group">
              <CardContent className="p-6">
                <img
                  src="/mobile-hydraulic-crane-construction.jpg"
                  alt="Crane Rental"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-warning transition-colors">
                  Crane Rental
                </h3>
                <p className="text-zinc-400 mb-4">Hydraulic, mobile, and tower cranes for all lifting requirements</p>
                <ul className="space-y-2 text-sm text-zinc-400">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-warning" />
                    Up to 200-ton capacity
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-warning" />
                    Certified operators included
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-zinc-800 border-zinc-700 hover:border-warning transition-all group">
              <CardContent className="p-6">
                <img
                  src="/jcb-excavator-construction-equipment.jpg"
                  alt="JCB Rental"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-warning transition-colors">
                  JCB Rental
                </h3>
                <p className="text-zinc-400 mb-4">Heavy-duty excavators and loaders for earthmoving work</p>
                <ul className="space-y-2 text-sm text-zinc-400">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-warning" />
                    Multiple models available
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-warning" />
                    Well-maintained fleet
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-zinc-800 border-zinc-700 hover:border-warning transition-all group">
              <CardContent className="p-6">
                <img
                  src="/road-roller-compactor-construction.jpg"
                  alt="Road Roller Rental"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-warning transition-colors">
                  Road Roller Rental
                </h3>
                <p className="text-zinc-400 mb-4">Vibratory and static rollers for road construction projects</p>
                <ul className="space-y-2 text-sm text-zinc-400">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-warning" />
                    Single & tandem drum rollers
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-warning" />
                    Latest technology
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-zinc-800 border-zinc-700 hover:border-warning transition-all group">
              <CardContent className="p-6">
                <img
                  src="/farana-f15-mobile-crane.jpg"
                  alt="Farana F15 Crane"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-warning transition-colors">
                  Farana Rental
                </h3>
                <p className="text-zinc-400 mb-4">Complete range of construction machinery and tools</p>
                <ul className="space-y-2 text-sm text-zinc-400">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-warning" />
                    Bulldozers, compactors & more
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-warning" />
                    Flexible rental terms
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing & Booking Section */}
      <section id="pricing" className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Pricing & Booking</h2>
            <p className="text-xl text-zinc-400">Transparent pricing with flexible rental options</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Pricing Cards */}
            <div className="space-y-6">
              <Card className="bg-zinc-900 border-2 border-warning">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white">JCB Rental</h3>
                      <p className="text-zinc-400">Excavators & Loaders</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-warning">₹15,000</div>
                      <div className="text-sm text-zinc-400">per hour</div>
                    </div>
                  </div>
                  <div className="flex gap-4 text-sm text-zinc-400">
                    <span>₹12,000 / day</span>
                    <span>₹3,50,000 / month</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-zinc-900 border-2 border-zinc-700 hover:border-warning transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white">Crane Rental</h3>
                      <p className="text-zinc-400">20-50 Ton Capacity</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-warning">₹7,000</div>
                      <div className="text-sm text-zinc-400">per day</div>
                    </div>
                  </div>
                  <div className="flex gap-4 text-sm text-zinc-400">
                    <span>₹7,00,000 / month</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-zinc-900 border-2 border-zinc-700 hover:border-warning transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white">Road Roller</h3>
                      <p className="text-zinc-400">Vibratory Compactor</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-warning">₹8,000</div>
                      <div className="text-sm text-zinc-400">per day</div>
                    </div>
                  </div>
                  <div className="flex gap-4 text-sm text-zinc-400">
                    <span>₹2,30,000 / month</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Form */}
            <Card className="bg-zinc-900 border-warning">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Book Equipment</h3>
                <form className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-white">
                      Full Name
                    </Label>
                    <Input id="name" placeholder="Enter your name" className="bg-zinc-800 border-zinc-700 text-white" />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-white">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="equipment" className="text-white">
                      Equipment Type
                    </Label>
                    <Select>
                      <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">
                        <SelectValue placeholder="Select equipment" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="crane">Mobile Crane</SelectItem>
                        <SelectItem value="jcb">JCB</SelectItem>
                        <SelectItem value="roller">Road Roller</SelectItem>
                        <SelectItem value="other">Other Equipment</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="duration" className="text-white">
                      Rental Duration
                    </Label>
                    <Select>
                      <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Hourly</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="location" className="text-white">
                      Location
                    </Label>
                    <Textarea
                      id="location"
                      placeholder="Enter project location"
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-warning hover:bg-warning/90 text-black font-bold text-lg py-6"
                  >
                    Submit Booking Request
                  </Button>
                  <p className="text-xs text-zinc-400 text-center">We'll confirm your booking within 2 hours</p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-zinc-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Why Choose Us</h2>
            <p className="text-xl text-zinc-400">Your trusted partner for heavy equipment rental</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mb-4">
                <Star className="h-8 w-8 text-warning" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Experienced Operators</h3>
              <p className="text-zinc-400">Certified professionals with 10+ years of experience</p>
            </div>

            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mb-4">
                <Wrench className="h-8 w-8 text-warning" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Well-Maintained Machines</h3>
              <p className="text-zinc-400">Regular servicing and safety checks on all equipment</p>
            </div>

            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mb-4">
                <Clock className="h-8 w-8 text-warning" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">On-Time Service</h3>
              <p className="text-zinc-400">Punctual delivery and pickup guaranteed</p>
            </div>

            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 className="h-8 w-8 text-warning" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Affordable Pricing</h3>
              <p className="text-zinc-400">Competitive rates with transparent pricing</p>
            </div>

            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mb-4">
                <Phone className="h-8 w-8 text-warning" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">24/7 Availability</h3>
              <p className="text-zinc-400">Round-the-clock support and emergency services</p>
            </div>

            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mb-4">
                <Truck className="h-8 w-8 text-warning" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Wide Coverage</h3>
              <p className="text-zinc-400">Serving multiple cities and regions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Support Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Customer Support</h2>
              <p className="text-xl text-zinc-400">We're here to help you 24/7</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <Card className="bg-zinc-900 border-zinc-700">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Phone className="h-6 w-6 text-warning mt-1" />
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">Call Us</h3>
                      <a href="tel:+919876543210" className="text-warning hover:underline text-lg">
                        +91 99597 40537
                      </a>
                      <p className="text-sm text-zinc-400 mt-1">Available 24/7</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-zinc-900 border-zinc-700">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Mail className="h-6 w-6 text-warning mt-1" />
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">Email Us</h3>
                      <a href="mailto:info@cranepro.com" className="text-warning hover:underline">
                        sjemguttur@gmail.com
                      </a>
                      <p className="text-sm text-zinc-400 mt-1">&nbsp;</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-zinc-900 border-warning">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">Request a Callback</h3>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="callback-name" className="text-white">
                        Name
                      </Label>
                      <Input
                        id="callback-name"
                        placeholder="Your name"
                        className="bg-zinc-800 border-zinc-700 text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="callback-phone" className="text-white">
                        Phone
                      </Label>
                      <Input
                        id="callback-phone"
                        type="tel"
                        placeholder="Your phone"
                        className="bg-zinc-800 border-zinc-700 text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="callback-message" className="text-white">
                      Message (Optional)
                    </Label>
                    <Textarea
                      id="callback-message"
                      placeholder="Tell us how we can help"
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-warning hover:bg-warning/90 text-black font-bold py-6">
                    Request Callback
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Dealer Section */}
      <section id="contact" className="py-20 bg-zinc-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact the Dealer</h2>
            <p className="text-xl text-zinc-400">Visit us or get in touch</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="space-y-6">
              <Card className="bg-black border-zinc-800">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-warning mb-6">CranePro Rentals</h3>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <Phone className="h-6 w-6 text-warning mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-white mb-1">Phone</h4>
                        <a href="tel:+919876543210" className="text-zinc-400 hover:text-warning">
                          +91 9959470537
                        </a>
                        <br />
                        <a href="tel:+919876543211" className="text-zinc-400 hover:text-warning">
                          +91 9632110699
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <Mail className="h-6 w-6 text-warning mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-white mb-1">Email</h4>
                        <a href="mailto:info@cranepro.com" className="text-zinc-400 hover:text-warning">
                          sjemguttur@gmail.com
                        </a>
                        <br />
                        <a href="mailto:support@cranepro.com" className="text-zinc-400 hover:text-warning">
                          sbicap3504@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <MapPin className="h-6 w-6 text-warning mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-white mb-1">Address</h4>
                        <p className="text-zinc-400">
                          Kia Company
                          <br />
                          4/12A Main Bazar, Gutturu (V)
                          <br />
                          Penukonda (M), Sri Sathya Sai (D)
                          <br />
                          515164
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <Clock className="h-6 w-6 text-warning mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-white mb-1">Working Hours</h4>
                        <p className="text-zinc-400">
                          Open 24 Hours - All Days
                          <br />
                          <span className="text-warning">Sunday: Available for Emergency Services</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-zinc-800">
                    <Button className="w-full bg-warning hover:bg-warning/90 text-black font-bold py-6">
                      Get Directions
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="h-[600px] rounded-lg overflow-hidden border-2 border-zinc-800">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0156525535716!2d77.21419931508044!3d28.62367998242712!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd371d9e9c1f%3A0x6b89f6bfb3e0b8e5!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1635339421234!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Location Map"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-zinc-800 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <HardHat className="h-8 w-8 text-warning" />
                <span className="text-2xl font-bold text-white">SJEM</span>
              </div>
              <p className="text-zinc-400 text-sm">
                Your trusted partner for crane, JCB, and heavy equipment rental services.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#services" className="text-zinc-400 hover:text-warning">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="text-zinc-400 hover:text-warning">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-zinc-400 hover:text-warning">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="text-zinc-400 hover:text-warning">
                    About Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-zinc-400 hover:text-warning">
                    Crane Rental
                  </a>
                </li>
                <li>
                  <a href="#" className="text-zinc-400 hover:text-warning">
                    JCB Rental
                  </a>
                </li>
                <li>
                  <a href="#" className="text-zinc-400 hover:text-warning">
                    Road Roller
                  </a>
                </li>
                <li>
                  <a href="#" className="text-zinc-400 hover:text-warning">
                    Farana Rental
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Connect With Us</h4>
              <div className="flex gap-4 mb-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-zinc-800 hover:bg-warning rounded-full flex items-center justify-center text-white hover:text-black transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-zinc-800 hover:bg-warning rounded-full flex items-center justify-center text-white hover:text-black transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-zinc-800 hover:bg-warning rounded-full flex items-center justify-center text-white hover:text-black transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.585-.072-4.947c-.061-1.17-.256-1.805-.558-2.227-.306-.562-.479-.96-.899-1.382-.421-.42-.679-.819-.896-1.381-.164-.422-.36-1.057-.413-2.227-.057-1.266-.07-1.646-.07-4.85s-.015-3.585-.074-4.85c-.061-1.17-.256-1.805-.421-2.227-.224-.562-.479-.96-.899-1.382-.421-.419-.824-.679-1.38-.896-.42-.164-1.065-.36-2.235-.413-1.274-.057-1.649-.07-4.859-.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.81-.689-1.379-.898-.42-.166-1.051-.361-2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
                  </svg>
                </a>
              </div>
              <p className="text-sm text-zinc-400">Follow us for updates and offers</p>
            </div>
          </div>

          <div className="border-t border-zinc-800 pt-8 text-center text-sm text-zinc-400">
            <p>© 2025 Sai Jyothi Earth Movers. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110 z-50"
        aria-label="Contact on WhatsApp"
      >
        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </div>
  )
}
