"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Field, FieldGroup } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Clock, Users, Sparkles } from "lucide-react"
import { toast } from "sonner"

export function ReservationSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    occasion: "",
    requests: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    toast.success("Reservation Confirmed!", {
      description: `Thank you ${formData.name}! We&apos;ve reserved a table for ${formData.guests} on ${formData.date} at ${formData.time}. A confirmation has been sent to ${formData.email}.`,
    })

    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "",
      occasion: "",
      requests: "",
    })
    setIsSubmitting(false)
  }

  return (
    <section id="reservation" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <div className="motion-fade-up">
            <p className="text-accent uppercase tracking-[0.3em] text-sm mb-4">
              Reservations
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-balance">
              Reserve Your Dining Experience
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Secure your table at Savoria for an unforgettable culinary journey.
              Whether it&apos;s a romantic dinner, business meeting, or special
              celebration, we&apos;re here to create memorable moments.
            </p>

            <div className="space-y-6 reveal-stagger">
              <div className="group relative overflow-hidden border border-cyan-300/20 bg-[oklch(0.15_0.016_255)]/70 backdrop-blur-sm px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/45 hover:shadow-lg hover:shadow-cyan-400/10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-300/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-12 h-12 border border-cyan-300/35 bg-[oklch(0.2_0.02_250)] text-cyan-100 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-cyan-100">Opening Hours</h3>
                    <p className="text-sm text-[oklch(0.82_0.01_220)]/75">
                      Lunch: 12:00 PM - 3:00 PM | Dinner: 6:00 PM - 11:00 PM
                    </p>
                  </div>
                </div>
              </div>
              <div className="group relative overflow-hidden border border-cyan-300/20 bg-[oklch(0.15_0.016_255)]/70 backdrop-blur-sm px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/45 hover:shadow-lg hover:shadow-cyan-400/10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-300/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-12 h-12 border border-cyan-300/35 bg-[oklch(0.2_0.02_250)] text-cyan-100 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-cyan-100">Private Events</h3>
                    <p className="text-sm text-[oklch(0.82_0.01_220)]/75">
                      Available for groups of 15+ guests
                    </p>
                  </div>
                </div>
              </div>
              <div className="group relative overflow-hidden border border-cyan-300/20 bg-[oklch(0.15_0.016_255)]/70 backdrop-blur-sm px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/45 hover:shadow-lg hover:shadow-cyan-400/10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-300/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-12 h-12 border border-cyan-300/35 bg-[oklch(0.2_0.02_250)] text-cyan-100 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-cyan-100">Special Occasions</h3>
                    <p className="text-sm text-[oklch(0.82_0.01_220)]/75">
                      Let us know and we&apos;ll make it extra special
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="relative overflow-hidden border border-border/80 bg-card/95 p-8 md:p-10 shadow-2xl shadow-black/25 motion-fade-up">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/12 via-transparent to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-accent/14 blur-3xl"
            />
            <form onSubmit={handleSubmit}>
              <FieldGroup className="relative z-10 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Field>
                    <Label htmlFor="name" className="text-foreground/85">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                      className="rounded-none border-border/80 bg-background/65 focus-visible:ring-accent/45"
                    />
                  </Field>
                  <Field>
                    <Label htmlFor="email" className="text-foreground/85">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                      className="rounded-none border-border/80 bg-background/65 focus-visible:ring-accent/45"
                    />
                  </Field>
                </div>

                <Field>
                  <Label htmlFor="phone" className="text-foreground/85">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (234) 567-890"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    required
                    className="rounded-none border-border/80 bg-background/65 focus-visible:ring-accent/45"
                  />
                </Field>

                <div className="grid md:grid-cols-2 gap-6">
                  <Field>
                    <Label htmlFor="date" className="text-foreground/85">
                      Date
                    </Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) =>
                          setFormData({ ...formData, date: e.target.value })
                        }
                        required
                        className="rounded-none pl-10 border-border/80 bg-background/65 focus-visible:ring-accent/45"
                      />
                    </div>
                  </Field>
                  <Field>
                    <Label htmlFor="time" className="text-foreground/85">
                      Time
                    </Label>
                    <Select
                      value={formData.time}
                      onValueChange={(value) =>
                        setFormData({ ...formData, time: value })
                      }
                    >
                      <SelectTrigger className="rounded-none border-border/80 bg-background/65 focus-visible:ring-accent/45">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="12:00">12:00 PM</SelectItem>
                        <SelectItem value="12:30">12:30 PM</SelectItem>
                        <SelectItem value="13:00">1:00 PM</SelectItem>
                        <SelectItem value="13:30">1:30 PM</SelectItem>
                        <SelectItem value="18:00">6:00 PM</SelectItem>
                        <SelectItem value="18:30">6:30 PM</SelectItem>
                        <SelectItem value="19:00">7:00 PM</SelectItem>
                        <SelectItem value="19:30">7:30 PM</SelectItem>
                        <SelectItem value="20:00">8:00 PM</SelectItem>
                        <SelectItem value="20:30">8:30 PM</SelectItem>
                        <SelectItem value="21:00">9:00 PM</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <Field>
                    <Label htmlFor="guests" className="text-foreground/85">
                      Number of Guests
                    </Label>
                    <Select
                      value={formData.guests}
                      onValueChange={(value) =>
                        setFormData({ ...formData, guests: value })
                      }
                    >
                      <SelectTrigger className="rounded-none border-border/80 bg-background/65 focus-visible:ring-accent/45">
                        <SelectValue placeholder="Select guests" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Guest</SelectItem>
                        <SelectItem value="2">2 Guests</SelectItem>
                        <SelectItem value="3">3 Guests</SelectItem>
                        <SelectItem value="4">4 Guests</SelectItem>
                        <SelectItem value="5">5 Guests</SelectItem>
                        <SelectItem value="6">6 Guests</SelectItem>
                        <SelectItem value="7">7 Guests</SelectItem>
                        <SelectItem value="8">8+ Guests</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field>
                    <Label htmlFor="occasion" className="text-foreground/85">
                      Occasion (Optional)
                    </Label>
                    <Select
                      value={formData.occasion}
                      onValueChange={(value) =>
                        setFormData({ ...formData, occasion: value })
                      }
                    >
                      <SelectTrigger className="rounded-none border-border/80 bg-background/65 focus-visible:ring-accent/45">
                        <SelectValue placeholder="Select occasion" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="birthday">Birthday</SelectItem>
                        <SelectItem value="anniversary">Anniversary</SelectItem>
                        <SelectItem value="business">Business Dinner</SelectItem>
                        <SelectItem value="date">Date Night</SelectItem>
                        <SelectItem value="celebration">Celebration</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                <Field>
                  <Label htmlFor="requests" className="text-foreground/85">
                    Special Requests (Optional)
                  </Label>
                  <Textarea
                    id="requests"
                    placeholder="Dietary restrictions, seating preferences, or any special requests..."
                    value={formData.requests}
                    onChange={(e) =>
                      setFormData({ ...formData, requests: e.target.value })
                    }
                    className="rounded-none min-h-[100px] border-border/80 bg-background/65 focus-visible:ring-accent/45"
                  />
                </Field>

                <Button
                  type="submit"
                  className="w-full rounded-none py-6 text-base bg-[oklch(0.22_0.02_258)] text-[oklch(0.93_0.01_220)] border border-cyan-300/35 hover:bg-[oklch(0.26_0.03_250)] hover:text-cyan-100 shadow-lg shadow-cyan-400/15 transition-all duration-300 hover:translate-y-[-2px]"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Processing..." : "Confirm Reservation"}
                </Button>
              </FieldGroup>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
