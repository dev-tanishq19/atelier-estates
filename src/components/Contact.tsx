import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import Link from "./Link";

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    else if (form.name.trim().length < 3) next.name = "Please enter your name (minimum 3 characters).";
    if (!form.email.trim()) next.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) next.phone = "Please enter your phone number.";
    else if (!/^([+]?\s?\d{1,4}\s?\d{5,}\s?\d{1,2})$/.test(form.phone)) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!form.message.trim()) next.message = "Please enter your message.";
    else if (form.message.trim().length < 20) {
      next.message = "Please tell us more about your requirements (minimum 20 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    // Simulated submission with realistic loading state
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSubmitting(false);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <section className="section" id="contact" aria-label="Contact">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="section-header text-center">
            <span className="section-eyebrow">Thank You</span>
            <h2 className="section-title">Enquiry Received</h2>
          </div>
          <div className="max-w-2xl mx-auto text-center py-24">
            <div className="w-20 h-20 rounded-none border border-charcoal/10 flex items-center justify-center mx-auto mb-8 bg-ivory text-charcoal">
              <Mail size={36} strokeWidth={1.5} />
            </div>
            <h3 className="mb-6 text-2xl md:text-3xl font-serif text-charcoal">
              Your enquiry has been received.
            </h3>
            <p className="text-lg text-olive-dark leading-relaxed mb-12">
              We will review your requirements and respond within two business days.
              Please note this is a fictional portfolio demonstration — no actual
              enquiry is transmitted.
            </p>
            <Link href="#contact" className="btn" onClick={() => setSubmitted(false)}>
              Send another enquiry
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section" id="contact" aria-label="Contact">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="section-header mb-20 text-center">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Get in touch</h2>
          <p className="section-desc">
            Arrange a consultation or discuss your property requirements. Our dedicated
            studio is available for in-depth discussions by appointment.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-16">
          <form onSubmit={handleSubmit} noValidate className="lg:col-span-2 space-y-8">
            <div className="space-y-3">
              <label className="label" htmlFor="contact-name">
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                className={`input ${errors.name ? "border-bronze" : ""}`}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Johnathan Smith"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
              />
              {errors.name && (
                <p id="contact-name-error" className="text-xs text-bronze font-medium">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-3">
              <label className="label" htmlFor="contact-email">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                className={`input ${errors.email ? "border-bronze" : ""}`}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="hello@example.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
              />
              {errors.email && (
                <p id="contact-email-error" className="text-xs text-bronze font-medium">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="space-y-3">
              <label className="label" htmlFor="contact-phone">
                Contact Number
              </label>
              <input
                id="contact-phone"
                type="tel"
                className={`input ${errors.phone ? "border-bronze" : ""}`}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 22 1234 5678"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "contact-phone-error" : undefined}
              />
              {errors.phone && (
                <p id="contact-phone-error" className="text-xs text-bronze font-medium">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="space-y-3">
              <label className="label" htmlFor="contact-message">
                Your Requirements
              </label>
              <textarea
                id="contact-message"
                rows={6}
                className={`input ${errors.message ? "border-bronze" : ""}`}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Please describe your ideal property requirements, architectural preferences, and any specific criteria..."
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
              />
              {errors.message && (
                <p id="contact-message-error" className="text-xs text-bronze font-medium">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="text-[10px] text-charcoal/40 uppercase tracking-widest font-semibold space-y-2">
              <p className="font-bold text-charcoal/60">Required Fields</p>
              <ul className="list-disc list-inside space-y-1 pl-2 text-charcoal/50 font-normal">
                <li>Your full name and valid contact details</li>
                <li>Clear property requirements and criteria</li>
                <li>Any specific architectural preferences</li>
              </ul>
            </div>

            <button
              type="submit"
              className="w-full btn !py-5 disabled:opacity-50 disabled:pointer-events-none"
              disabled={submitting}
            >
              {submitting ? "Submitting enquiry..." : "Submit Enquiry"}
            </button>
          </form>

          <div className="lg:col-span-3 space-y-10">
            <div className="border border-charcoal/10 bg-ivory/30 p-10 rounded-none">
              <h3 className="text-xl font-serif text-charcoal mb-8">Studio Contact</h3>

              <div className="space-y-10">
                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-none border border-charcoal/10 bg-white flex items-center justify-center shrink-0">
                    <MapPin size={20} strokeWidth={1.5} className="text-charcoal/60" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-charcoal mb-1">Studio Location</p>
                    <p className="text-sm text-olive-dark leading-relaxed">
                      Atelier Estates — Portfolio Demonstration<br />
                      B/2, Alt Amount, Malad East,<br />
                      Mumbai, Maharashtra 400097, India
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-none border border-charcoal/10 bg-white flex items-center justify-center shrink-0">
                    <Mail size={20} strokeWidth={1.5} className="text-charcoal/60" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-charcoal mb-1">Email</p>
                    <p className="text-sm text-olive-dark break-all">
                      enquiries@atelierestates.example
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-none border border-charcoal/10 bg-white flex items-center justify-center shrink-0">
                    <Phone size={20} strokeWidth={1.5} className="text-charcoal/60" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-charcoal mb-1">Phone</p>
                    <p className="text-sm text-olive-dark">+91 98766 55554</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-charcoal/10 pt-10">
              <p className="text-xs text-charcoal/50 leading-relaxed mb-6">
                Atelier Estates is a fictional brand created for a portfolio demonstration.
                All property listings, prices, location details, and business information
                are completely fictional and for illustrative purposes only. No actual
                real estate services are offered or represented.
              </p>
              <p className="text-xs text-charcoal/50 leading-relaxed">
                This form submission will simulate an enquiry receipt and will not
                trigger any actual business processes or notifications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
