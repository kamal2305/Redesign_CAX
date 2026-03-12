import React, { useState } from 'react';
import { COMPANY_INFO, INQUIRY_TYPES } from '../config';
import { AccentOrbs, SectionHeading, SectionTag, SurfaceCard } from '../components/ui';
import { revealClass, useReveal } from '../hooks/useReveal';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    inquiryType: 'General Inquiry',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const heroReveal = useReveal<HTMLDivElement>(0.12);
  const formReveal = useReveal<HTMLDivElement>(0.12);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email address';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    else if (formData.message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters';

    return newErrors;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLoading(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({ type: 'success', message: data.message || 'Thank you for your inquiry!' });
        setFormData({ firstName: '', lastName: '', email: '', inquiryType: 'General Inquiry', message: '' });
      } else {
        setSubmitStatus({ type: 'error', message: data.error || 'Failed to send inquiry. Please try again.' });
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Network error. Please check your connection and try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((previous) => ({ ...previous, [field]: value }));
    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: '' }));
    }
  };

  return (
    <main className="overflow-hidden bg-cream pt-24 dark:bg-background-dark">
      <section className="relative px-4 pb-10 pt-8 sm:px-6 lg:px-8">
        <AccentOrbs />
        <div ref={heroReveal.ref} className={`mx-auto max-w-7xl ${revealClass(heroReveal.isVisible)}`}>
          <SurfaceCard className="rounded-[40px] p-8 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <SectionTag>Get in Touch</SectionTag>
                <h1 className="mt-6 font-display text-5xl leading-[0.9] text-charcoal sm:text-6xl dark:text-cream">
                  Start the conversation
                  <span className="block text-primary">with a clearer consultation page.</span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-charcoal/68 dark:text-cream/68">
                  Ready to bring your vision to life? The original contact information stays intact, while the new layout makes it easier to trust, reach, and brief the studio.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <SurfaceCard className="depth-card p-6">
                  <p className="text-xs uppercase tracking-[0.24em] text-charcoal/45 dark:text-cream/45">Studio address</p>
                  <p className="mt-4 text-sm leading-7 text-charcoal/72 dark:text-cream/72">{COMPANY_INFO.location.fullAddress}</p>
                </SurfaceCard>
                <SurfaceCard className="depth-card bg-[#dce6f6] p-6 dark:bg-[#10203d]">
                  <p className="text-xs uppercase tracking-[0.24em] text-charcoal/45 dark:text-cream/45">Primary contact</p>
                  <p className="mt-4 text-sm leading-7 text-charcoal dark:text-cream">{COMPANY_INFO.contact.primaryPhone}</p>
                  <p className="mt-2 text-sm leading-7 text-charcoal dark:text-cream">{COMPANY_INFO.contact.email}</p>
                </SurfaceCard>
              </div>
            </div>
          </SurfaceCard>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 dark:bg-surface-dark">
        <div ref={formReveal.ref} className={`mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.88fr_1.12fr] ${revealClass(formReveal.isVisible)}`}>
          <div className="space-y-6">
            <SectionHeading
              tag="Consultation"
              title={<>Everything you need to connect with CreateX.</>}
              description="The inquiry flow, validation rules, and API submission stay unchanged. This refresh focuses on trust, clarity, and stronger visual framing."
            />
            {[
              { label: 'Our Studio', value: COMPANY_INFO.location.fullAddress, href: undefined, icon: 'location_on' },
              { label: 'Email Us', value: COMPANY_INFO.contact.email, href: `mailto:${COMPANY_INFO.contact.email}`, icon: 'mail' },
              { label: 'Call Us', value: COMPANY_INFO.contact.phones.join(' / '), href: undefined, icon: 'call' },
            ].map((item) => (
              <SurfaceCard key={item.label} className="depth-card p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                    <span className="material-icons">{item.icon}</span>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-charcoal/45 dark:text-cream/45">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="mt-3 block text-sm leading-7 text-charcoal transition hover:text-primary dark:text-cream">
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-3 text-sm leading-7 text-charcoal/72 dark:text-cream/72">{item.value}</p>
                    )}
                  </div>
                </div>
              </SurfaceCard>
            ))}
            <div className="overflow-hidden rounded-[28px] border border-charcoal/8 dark:border-white/10">
              <iframe
                className="h-80 w-full border-0 grayscale transition duration-700 hover:grayscale-0"
                src={COMPANY_INFO.mapEmbedUrl}
                allowFullScreen={true}
                loading="lazy"
                title={`${COMPANY_INFO.name} Location Map`}
              />
            </div>
          </div>

          <SurfaceCard className="rounded-[36px] p-8 sm:p-10">
            <h2 className="font-display text-4xl text-charcoal dark:text-cream">Send us a message</h2>
            <p className="mt-3 text-sm leading-7 text-charcoal/68 dark:text-cream/68">
              Share your project idea, and we will take it from first conversation to next step.
            </p>

            {submitStatus.type ? (
              <div className={`mt-6 rounded-[20px] p-4 text-sm ${
                submitStatus.type === 'success'
                  ? 'bg-primary/10 text-primary'
                  : 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400'
              }`}>
                {submitStatus.message}
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="mb-2 block text-sm font-medium text-charcoal/72 dark:text-cream/72">First Name</label>
                  <input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(event) => handleChange('firstName', event.target.value)}
                    className={`w-full rounded-2xl bg-[#f6f8fb] px-4 py-3 text-charcoal outline-none transition focus:ring-2 focus:ring-primary/30 dark:bg-background-dark dark:text-cream ${errors.firstName ? 'ring-2 ring-red-400' : ''}`}
                    placeholder="John"
                  />
                  {errors.firstName ? <p className="mt-2 text-xs text-red-500">{errors.firstName}</p> : null}
                </div>
                <div>
                  <label htmlFor="lastName" className="mb-2 block text-sm font-medium text-charcoal/72 dark:text-cream/72">Last Name</label>
                  <input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(event) => handleChange('lastName', event.target.value)}
                    className={`w-full rounded-2xl bg-[#f6f8fb] px-4 py-3 text-charcoal outline-none transition focus:ring-2 focus:ring-primary/30 dark:bg-background-dark dark:text-cream ${errors.lastName ? 'ring-2 ring-red-400' : ''}`}
                    placeholder="Doe"
                  />
                  {errors.lastName ? <p className="mt-2 text-xs text-red-500">{errors.lastName}</p> : null}
                </div>
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-charcoal/72 dark:text-cream/72">Email Address</label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(event) => handleChange('email', event.target.value)}
                  className={`w-full rounded-2xl bg-[#f6f8fb] px-4 py-3 text-charcoal outline-none transition focus:ring-2 focus:ring-primary/30 dark:bg-background-dark dark:text-cream ${errors.email ? 'ring-2 ring-red-400' : ''}`}
                  placeholder="john@example.com"
                />
                {errors.email ? <p className="mt-2 text-xs text-red-500">{errors.email}</p> : null}
              </div>
              <div>
                <label htmlFor="inquiryType" className="mb-2 block text-sm font-medium text-charcoal/72 dark:text-cream/72">Inquiry Type</label>
                <select
                  id="inquiryType"
                  value={formData.inquiryType}
                  onChange={(event) => handleChange('inquiryType', event.target.value)}
                  className="w-full rounded-2xl bg-[#f6f8fb] px-4 py-3 text-charcoal outline-none transition focus:ring-2 focus:ring-primary/30 dark:bg-background-dark dark:text-cream"
                >
                  {INQUIRY_TYPES.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-charcoal/72 dark:text-cream/72">Your Message</label>
                <textarea
                  id="message"
                  rows={6}
                  value={formData.message}
                  onChange={(event) => handleChange('message', event.target.value)}
                  className={`w-full rounded-2xl bg-[#f6f8fb] px-4 py-3 text-charcoal outline-none transition focus:ring-2 focus:ring-primary/30 dark:bg-background-dark dark:text-cream ${errors.message ? 'ring-2 ring-red-400' : ''}`}
                  placeholder="Tell us about your project..."
                />
                {errors.message ? <p className="mt-2 text-xs text-red-500">{errors.message}</p> : null}
              </div>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-primary hover:text-charcoal disabled:opacity-50 dark:bg-white dark:text-charcoal"
              >
                {loading ? 'Sending...' : 'Send Inquiry'}
                <span className="material-icons text-base">north_east</span>
              </button>
            </form>
          </SurfaceCard>
        </div>
      </section>
    </main>
  );
};

export default Contact;
