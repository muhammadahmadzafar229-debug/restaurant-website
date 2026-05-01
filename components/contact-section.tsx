"use client"

import { MapPin, Phone, Mail, Clock } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Location",
    details: ["123 Culinary Ave", "New York, NY"],
  },
  {
    icon: Phone,
    title: "Phone",
    details: ["+1 (234) 567-890", "Call us anytime"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["hello@savoria.com", "Fast response support"],
  },
  {
    icon: Clock,
    title: "Hours",
    details: ["Daily: 12pm - 3pm", "Dinner: 6pm - 11pm"],
  },
]

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 md:py-32 bg-[oklch(0.11_0.02_255)] text-[oklch(0.93_0.01_220)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,oklch(0.65_0.2_250_/_0.14),transparent_35%),radial-gradient(circle_at_90%_90%,oklch(0.75_0.18_190_/_0.12),transparent_40%)]"
      />
      <div className="container relative z-10 mx-auto px-6 max-w-6xl py-10 md:py-14">
        <div className="absolute inset-0 rounded-3xl border border-cyan-300/20 bg-[oklch(0.115_0.013_255)]/78 shadow-[0_24px_70px_-42px_rgba(56,189,248,0.35)] ring-1 ring-white/5" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-px rounded-2xl bg-[linear-gradient(135deg,oklch(0.75_0.18_200_/_0.12),transparent_35%,transparent_65%,oklch(0.67_0.16_240_/_0.1))]"
        />
        <div className="relative z-10 px-4 md:px-8">
          <div className="text-center mb-16 motion-fade-up">
          <p className="text-[oklch(0.8_0.18_230)] uppercase tracking-[0.3em] text-sm mb-4">
            Contact
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance bg-gradient-to-r from-cyan-200 via-sky-100 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(56,189,248,0.25)]">
            Connect With Savoria
          </h2>
          <p className="text-[oklch(0.8_0.01_220)]/80 max-w-2xl mx-auto">
            We&apos;d love to hear from you. Whether you have a question, want to make a
            reservation, or simply want to say hello, don&apos;t hesitate to reach out.
          </p>
        </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((item, index) => (
              <div
                key={item.title}
                className="text-center p-6 md:p-7 border border-cyan-300/20 bg-[oklch(0.16_0.018_255)]/80 backdrop-blur-sm hover:border-cyan-300/50 transition-colors duration-300 motion-fade-up hover-lift"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 mx-auto mb-5 rounded-lg border border-cyan-300/40 bg-[oklch(0.2_0.02_250)] flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.16)]">
                  <item.icon className="h-5 w-5 text-cyan-200" />
                </div>
                <h3 className="font-serif text-lg mb-3">{item.title}</h3>
                {item.details.map((detail, index) => (
                  <p key={index} className="text-[oklch(0.82_0.01_220)]/75 text-sm leading-6">
                    {detail}
                  </p>
                ))}
              </div>
            ))}
          </div>

        {/* Map */}
          <div className="mt-16 h-[400px] border border-cyan-300/25 bg-[oklch(0.15_0.015_255)] relative overflow-hidden motion-fade-up rounded-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976397304603!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sbd!4v1645644754879!5m2!1sen!2sbd"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(100%) invert(100%) contrast(110%) brightness(85%) hue-rotate(170deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant location map"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
