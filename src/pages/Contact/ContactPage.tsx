import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { PageTransition, Reveal } from '../../components/Motion/Reveal';
import { LuxuryButton } from '../../components/Buttons/LuxuryButton';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useToast } from '../../context/ToastContext';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  occasion: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  phone: '',
  occasion: 'Signature Cake Order',
  message: '',
};

export function ContactPage() {
  useDocumentTitle(
    'Contact & Bespoke Orders | Dazzling Brownie',
    'Reach our Old Pallavaram, Chennai patisserie atelier for custom celebration cakes, corporate brownie hampers, or tasting appointments.'
  );

  const { showToast } = useToast();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!/^[+\d\s()-]{8,15}$/.test(values.phone.trim())) {
      nextErrors.phone = 'Please enter a valid contact number.';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please share a few details (minimum 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast({
        type: 'error',
        title: 'Please check the highlighted fields',
        description: 'Some required enquiry details need your attention.',
      });
      return;
    }

    setSubmitted(true);
    setValues(INITIAL_VALUES);
    showToast({
      type: 'success',
      title: 'Enquiry Received!',
      description: 'Our Chennai patisserie concierge will reply within 2 business hours.',
    });
  };

  return (
    <PageTransition>
      {/* Header */}
      <section className="border-b border-cocoa-900/10 bg-cream-200/50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel-600">
                Atelier Concierge
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-cocoa-900 sm:text-5xl">
                Connect With Dazzling Brownie
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-cocoa-700 sm:text-base">
                Have a question about allergens, same-day celebration cakes, or corporate brownie
                gifting? Our pastry team is delighted to help.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Information & Location */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <div className="rounded-3xl border border-cocoa-900/10 bg-cream-50 p-7 shadow-sm">
                <h2 className="font-serif text-2xl font-semibold text-cocoa-900">
                  Flagship Patisserie
                </h2>
                <ul className="mt-6 space-y-5 text-sm text-cocoa-700">
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-cocoa-900 text-caramel-400">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-cocoa-900">Address</p>
                      <p className="mt-0.5 leading-relaxed">
                        Thirumurugan Nagar Second Street, Old Pallavaram, Chennai 600117
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-cocoa-900 text-caramel-400">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-cocoa-900">Concierge Desk</p>
                      <a
                        href="tel:+919940594742"
                        className="mt-0.5 block hover:text-caramel-700"
                      >
                        +91 99405 94742
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-cocoa-900 text-caramel-400">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-cocoa-900">Email</p>
                      <a
                        href="mailto:concierge@dazzlingbrownie.in"
                        className="mt-0.5 block hover:text-caramel-700"
                      >
                        concierge@dazzlingbrownie.in
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-cocoa-900 text-caramel-400">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-cocoa-900">Atelier Hours</p>
                      <p className="mt-0.5">Tuesday – Sunday: 9:30 AM – 9:30 PM</p>
                      <p className="text-xs text-cocoa-500">Closed Mondays for recipe trials</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-7 border-t border-cocoa-900/10 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cocoa-600">
                    Follow Our Kitchen
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-cocoa-900/15 bg-cream-100 px-4 py-2 text-xs font-medium text-cocoa-900 transition hover:bg-cocoa-900 hover:text-cream-100"
                    >
                      <Instagram className="h-3.5 w-3.5 text-caramel-600" />
                      <span>@dazzlingbrownie.in</span>
                    </a>
                    <a
                      href="mailto:concierge@dazzlingbrownie.in"
                      className="inline-flex items-center gap-2 rounded-full border border-cocoa-900/15 bg-cream-100 px-4 py-2 text-xs font-medium text-cocoa-900 transition hover:bg-cocoa-900 hover:text-cream-100"
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-caramel-600" />
                      <span>Corporate Gifting</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Location Visual Card */}
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-3xl border border-cocoa-900/10 bg-cocoa-900 p-7 text-cream-100 shadow-luxury">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-caramel-400">
                  Visit Us In Person
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-cream-50">
                  Old Pallavaram Tasting Salon
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-cocoa-200">
                  Drop by our Thirumurugan Nagar atelier for warm espresso pairings, chilled takeaway
                  brownies, and private wedding cake tasting consultations.
                </p>
                <a
                  href="https://maps.google.com/?q=Thirumurugan+Nagar+Second+Street+Old+Pallavaram+Chennai+600117"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-caramel-500 px-5 py-2.5 text-xs font-semibold text-cocoa-950 transition hover:bg-caramel-400"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="rounded-3xl border border-cocoa-900/10 bg-cream-50 p-7 shadow-sm sm:p-10">
                <h2 className="font-serif text-2xl font-semibold text-cocoa-900 sm:text-3xl">
                  Send an Enquiry
                </h2>
                <p className="mt-2 text-sm text-cocoa-600">
                  Tell us about your celebration date, guest count, or preferred flavours.
                </p>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-700/20 bg-emerald-50 p-4 text-sm text-emerald-900"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                    <div>
                      <p className="font-semibold">Thank you! Your message has been logged.</p>
                      <p className="mt-0.5 text-xs text-emerald-800">
                        Our patisserie concierge team responds daily between 9:30 AM and 8:00 PM IST.
                      </p>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-cocoa-800"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Aarav Sharma"
                        aria-invalid={Boolean(errors.name)}
                        className={`mt-2 h-12 w-full rounded-2xl border bg-cream-100 px-4 text-sm text-cocoa-900 placeholder:text-cocoa-400 focus:outline-none ${
                          errors.name
                            ? 'border-rose-500 focus:border-rose-600'
                            : 'border-cocoa-900/15 focus:border-caramel-500'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-700" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-cocoa-800"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="aarav@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`mt-2 h-12 w-full rounded-2xl border bg-cream-100 px-4 text-sm text-cocoa-900 placeholder:text-cocoa-400 focus:outline-none ${
                          errors.email
                            ? 'border-rose-500 focus:border-rose-600'
                            : 'border-cocoa-900/15 focus:border-caramel-500'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-700" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-cocoa-800"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+91 99405 94742"
                        aria-invalid={Boolean(errors.phone)}
                        className={`mt-2 h-12 w-full rounded-2xl border bg-cream-100 px-4 text-sm text-cocoa-900 placeholder:text-cocoa-400 focus:outline-none ${
                          errors.phone
                            ? 'border-rose-500 focus:border-rose-600'
                            : 'border-cocoa-900/15 focus:border-caramel-500'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-rose-700" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-occasion"
                        className="block text-xs font-semibold uppercase tracking-wider text-cocoa-800"
                      >
                        Enquiry Type
                      </label>
                      <select
                        id="contact-occasion"
                        value={values.occasion}
                        onChange={(e) => handleChange('occasion', e.target.value)}
                        className="mt-2 h-12 w-full rounded-2xl border border-cocoa-900/15 bg-cream-100 px-4 text-sm text-cocoa-900 focus:border-caramel-500 focus:outline-none"
                      >
                        <option value="Signature Cake Order">Signature Cake Order</option>
                        <option value="Bespoke Celebration Cake">Bespoke Celebration Cake</option>
                        <option value="Corporate Brownie Hampers">Corporate Brownie Hampers</option>
                        <option value="Allergens & General Question">
                          Allergens &amp; General Question
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-cocoa-800"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Share your preferred cake, date, eggless preference, or custom message..."
                      aria-invalid={Boolean(errors.message)}
                      className={`mt-2 w-full rounded-2xl border bg-cream-100 p-4 text-sm text-cocoa-900 placeholder:text-cocoa-400 focus:outline-none ${
                        errors.message
                          ? 'border-rose-500 focus:border-rose-600'
                          : 'border-cocoa-900/15 focus:border-caramel-500'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-700" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <LuxuryButton type="submit" variant="primary" size="lg">
                      <Send className="h-4 w-4 text-caramel-400" />
                      <span>Submit Enquiry</span>
                    </LuxuryButton>
                  </div>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
