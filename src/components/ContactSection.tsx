import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import { Check, CheckCircle2, Copy, Loader2, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { PROFILE, SERVICES } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionWatermark } from './SectionWatermark';

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (value: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  otherService?: string;
  details?: string;
}

type SubmitStatus =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent'; message: string; service: string }
  | { kind: 'fallback'; notice: string; message: string; service: string };

export function ContactSection({
  selectedService,
  onServiceChange,
  nameInputRef,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [otherService, setOtherService] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ kind: 'idle' });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService && errors.service) {
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
    if (selectedService !== 'Other' && errors.otherService) {
      setErrors((prev) => ({ ...prev, otherService: undefined }));
    }
  }, [selectedService, errors.service, errors.otherService]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    const nameVal = name.trim();
    const emailVal = email.trim();
    const serviceSelection = selectedService.trim();
    const otherServiceVal = otherService.trim();
    const detailsVal = details.trim();
    const isOther = serviceSelection === 'Other';
    const effectiveService = isOther ? otherServiceVal : serviceSelection;

    if (!nameVal) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!serviceSelection) {
      nextErrors.service = 'Please select a service.';
    } else if (isOther && !otherServiceVal) {
      nextErrors.otherService = 'Please specify the service you need.';
    }
    if (!detailsVal) {
      nextErrors.details = 'Please share a few details about your project.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ kind: 'idle' });
      return;
    }

    const messageBody =
      `Hi Gaurav! I visited your portfolio and would like to discuss a project.\n\n` +
      `Name: ${nameVal}\n` +
      `Email: ${emailVal}\n` +
      `Service: ${effectiveService}\n` +
      `Details: ${detailsVal}`;

    setStatus({ kind: 'submitting' });
    setCopied(false);

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: nameVal,
          email: emailVal,
          service: effectiveService,
          details: detailsVal,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        sent?: boolean;
        error?: string;
      } | null;

      if (response.ok && payload?.ok && payload?.sent) {
        setStatus({ kind: 'sent', message: messageBody, service: effectiveService });
        setName('');
        setEmail('');
        setOtherService('');
        setDetails('');
        onServiceChange('');
        return;
      }

      setStatus({
        kind: 'fallback',
        notice:
          payload?.error ||
          'Direct email delivery is not configured yet. Use WhatsApp, your email client, or copy the message below.',
        message: messageBody,
        service: effectiveService,
      });
    } catch {
      setStatus({
        kind: 'fallback',
        notice:
          'Could not reach the email endpoint right now. Send your prepared enquiry directly via WhatsApp, your email app, or copy the message below.',
        message: messageBody,
        service: effectiveService,
      });
    }
  };

  const activeMessage =
    status.kind === 'sent' || status.kind === 'fallback' ? status.message : null;
  const activeService =
    status.kind === 'sent' || status.kind === 'fallback' ? status.service : '';

  const handleCopy = async () => {
    if (!activeMessage) return;
    try {
      await navigator.clipboard.writeText(activeMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const whatsappHref = activeMessage
    ? `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(activeMessage)}`
    : PROFILE.whatsappDefaultUrl;

  const mailtoHref = activeMessage
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        `Project Enquiry: ${activeService}`,
      )}&body=${encodeURIComponent(activeMessage)}`
    : `mailto:${PROFILE.email}`;

  const isSubmitting = status.kind === 'submitting';

  return (
    <section id="contact" className="relative overflow-hidden py-24 bg-surface">
      <SectionWatermark word="CONNECT" align="right" topClassName="top-6 md:top-10" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left: Direct Contact Info + Portal Ring Visual */}
        <Reveal className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div
              className="relative w-14 h-14 flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <div className="absolute inset-0 rounded-full border border-primary/50 border-t-primary portal-ring-outer" />
              <div className="absolute inset-1.5 rounded-full border border-secondary/50 border-b-secondary portal-ring-inner" />
              <div className="w-5 h-5 rounded-full bg-primary/30 border border-primary flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-primary" />
              </div>
            </div>
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              Get In Touch
            </span>
          </div>

          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
            LET&apos;S CREATE SOMETHING{' '}
            <span className="text-gradient-hero">UNFORGETTABLE.</span>
          </h2>

          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Have a project in mind? Let&apos;s turn your vision into a beautiful digital
            experience.
          </p>

          <div className="flex flex-col gap-4 pt-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="rounded-lg bg-surface-container border border-outline-variant p-5 flex items-center gap-4 hover:border-primary transition-colors"
            >
              <span className="w-11 h-11 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-label text-label-sm text-on-surface-variant">Email</p>
                <p className="font-body text-body-md text-on-surface truncate">{PROFILE.email}</p>
              </div>
            </a>

            <a
              href={PROFILE.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-surface-container border border-outline-variant p-5 flex items-center gap-4 hover:border-primary transition-colors"
            >
              <span className="w-11 h-11 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-label text-label-sm text-on-surface-variant">WhatsApp</p>
                <p className="font-body text-body-md text-on-surface">{PROFILE.whatsappDisplay}</p>
              </div>
            </a>

            <div className="rounded-lg bg-surface-container border border-outline-variant p-5 flex items-center gap-4">
              <span className="w-11 h-11 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-label text-label-sm text-on-surface-variant">Location</p>
                <p className="font-body text-body-md text-on-surface">{PROFILE.location}</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: Validated Enquiry Form */}
        <Reveal className="lg:col-span-7" delayMs={100}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl bg-surface-container border border-outline-variant p-6 md:p-8 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">Full Name *</span>
                <input
                  ref={nameInputRef}
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  placeholder="Your full name"
                  className="w-full rounded-md bg-surface-container-low border border-outline-variant px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
                {errors.name && (
                  <span className="font-body text-body-sm text-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">Email Address *</span>
                <input
                  name="email"
                  type="email"
                  required
                  inputMode="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="you@company.com"
                  className="w-full rounded-md bg-surface-container-low border border-outline-variant px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
                {errors.email && (
                  <span className="font-body text-body-sm text-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </label>
            </div>

            <div className="flex flex-col gap-5">
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">Service Required *</span>
                <select
                  name="service"
                  required
                  value={selectedService}
                  onChange={(e) => {
                    onServiceChange(e.target.value);
                    if (e.target.value !== 'Other') {
                      setOtherService('');
                    }
                  }}
                  aria-invalid={Boolean(errors.service)}
                  className="w-full rounded-md bg-surface-container-low border border-outline-variant px-4 py-3 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="">Select a service</option>
                  {SERVICES.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
                {errors.service && (
                  <span className="font-body text-body-sm text-error" role="alert">
                    {errors.service}
                  </span>
                )}
              </label>

              {selectedService === 'Other' && (
                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-on-surface">
                    Please Specify Service *
                  </span>
                  <input
                    name="otherService"
                    type="text"
                    required
                    value={otherService}
                    onChange={(e) => {
                      setOtherService(e.target.value);
                      if (errors.otherService) {
                        setErrors((prev) => ({ ...prev, otherService: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.otherService)}
                    placeholder="Enter the service you need..."
                    className="w-full rounded-md bg-surface-container-low border border-outline-variant px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                  {errors.otherService && (
                    <span className="font-body text-body-sm text-error" role="alert">
                      {errors.otherService}
                    </span>
                  )}
                </label>
              )}
            </div>

            <label className="flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">Project Details *</span>
              <textarea
                name="details"
                rows={4}
                required
                value={details}
                onChange={(e) => {
                  setDetails(e.target.value);
                  if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
                }}
                aria-invalid={Boolean(errors.details)}
                placeholder="Tell me about your brand, goals, and timeline..."
                className="w-full rounded-md bg-surface-container-low border border-outline-variant px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
              {errors.details && (
                <span className="font-body text-body-sm text-error" role="alert">
                  {errors.details}
                </span>
              )}
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-7 py-3.5 font-label text-label-lg hover:scale-[1.02] transition-transform cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Sending Enquiry...</span>
                </>
              ) : (
                <>
                  <span>Send Project Enquiry</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </button>

            {status.kind === 'sent' && (
              <div
                className="rounded-lg bg-surface-container-low border border-success/50 p-5 flex flex-col gap-3"
                role="status"
              >
                <div className="flex items-center gap-2.5 text-success">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <p className="font-headline text-headline-sm text-on-surface">
                    Enquiry Sent Successfully
                  </p>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Thanks for reaching out! Your message has been emailed directly to Gaurav. Want a
                  faster reply? You can also ping on WhatsApp right away.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-label-lg whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>
            )}

            {status.kind === 'fallback' && (
              <div
                className="rounded-lg bg-surface-container-low border border-primary/40 p-5 flex flex-col gap-3"
                role="status"
              >
                <p className="font-headline text-headline-sm text-on-surface">
                  Ready to Send Directly
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">{status.notice}</p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-label-lg whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface-container text-on-surface px-5 py-2.5 font-label text-label-lg hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface-container text-on-surface px-5 py-2.5 font-label text-label-lg hover:border-primary hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-success" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
