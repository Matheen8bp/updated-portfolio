import { Navbar } from "@/components/navbar"
import { Projects } from "@/components/projects"
import { Services } from "@/components/services"
import { Skills } from "@/components/skills"
import { Stats } from "@/components/stats"
import { Testimonials } from "@/components/testimonials"
import { TypingName } from "@/components/typing-name"
import { Button } from "@/components/ui/button"
import ContactForm from "@/components/contact-form"
import ContactActions from "@/components/contact-actions"
import { Mail, MapPin, Phone } from "lucide-react"
import Image from "next/image"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#020617] to-[#071026] text-slate-100" suppressHydrationWarning>
      <Navbar />
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-32 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-square max-w-[400px] mx-auto">
              <Image
                src="/matheen-portait.jpg"
                alt="Profile"
                fill
                className="rounded-2xl object-cover"
                priority
              />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h1 className="text-4xl lg:text-6xl font-bold mb-4">
              <TypingName />
            </h1>
            <p className="text-slate-300 mb-8">
              I help their company and experience problems by building accessible and inclusive web products and digital
              experiences.
            </p>
            <div className="flex gap-4 items-center">
              <ContactActions showCopy={false} showSave={false} showWhatsApp={false} />
              <Button
                            size="lg"
                            variant="outline"
                            className="border-primary text-primary hover:bg-primary hover:text-white"
                            asChild
                          >
                            <a href="/Mohammed_Matheen_Professional_Resume.pdf" download="Mohammed_Matheen_Professional_Resume.pdf">
                              Download CV
                            </a>
                          </Button>
                        </div>
                      </div>
                    </div>

                    <Stats />
                  </section>

                  {/* Other Sections */}
                  <div className="container mx-auto px-4">
                    <Services />
                    <Projects />
                    <Skills />
                    <Testimonials />

                    {/* Contact Section */}
                    <section className="py-16" id="contact">
                      <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                          <h2 className="text-3xl font-bold mb-4">Let's Get In Touch</h2>
                          <p className="text-slate-300 max-w-2xl mx-auto">
                            Have a project in mind or want to discuss potential opportunities? I'm just a message away.
                          </p>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                          <div>
                            <div className="space-y-6">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                                  <Phone className="text-primary" size={24} />
                                </div>
                                <div>
                                  <h3 className="font-semibold">Phone</h3>
                                  <p className="text-slate-300">+91 8096276260</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                                  <Mail className="text-primary" size={24} />
                                </div>
                                <div>
                                  <h3 className="font-semibold">Email</h3>
                                  <p className="text-slate-300">mohammedmatheen8bp@gmail.com</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                                  <MapPin className="text-primary" size={24} />
                                </div>
                                <div>
                                  <h3 className="font-semibold">Address</h3>
                                  <p className="text-slate-300">Hyderabad, India</p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <ContactForm />
                        </div>
                      </div>
                    </section>
                  </div>

                  {/* Footer */}
                  <footer className="bg-gradient-to-t from-[#071227] to-[#03111a] mt-20 text-slate-300">
                    <div className="container mx-auto px-4 py-12">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div>
                          <h3 className="text-xl font-bold mb-4">matheen</h3>
                          <p className="text-slate-300">
                            Full Stack Developer based in your location. Available for freelance work.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-4">Company</h4>
                          <ul className="space-y-2 text-slate-300">
                            <li>About</li>
                            <li>Blog</li>
                            <li>Contact</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-4">Services</h4>
                          <ul className="space-y-2 text-slate-300">
                            <li>Web Development</li>
                            <li>UI/UX Design</li>
                            <li>Mobile Development</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-4">Contact Us</h4>
                          <ul className="space-y-2 text-slate-300">
                            <li>mohammedmatheen8bpgmail.com</li>
                            <li>+80962876260</li>
                            <li>idpl , nehru nagar,Hyderabad-37</li>
                          </ul>
                        </div>
                      </div>
                      <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-300">
                        <p>© 2024 matheen. All rights reserved.</p>
                      </div>
                    </div>
                  </footer>
                </main>
              )
            }
